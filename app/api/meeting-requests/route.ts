import { createClient } from '@supabase/supabase-js'
import { randomUUID } from 'node:crypto'
import { sendMeetingRequestEmail } from '@/lib/meeting-email'

export const runtime = 'nodejs'

const BUCKET = 'meeting-attachments'
const MAX_FILE_SIZE = 5 * 1024 * 1024
const ALLOWED_FILES: Record<string, string> = {
  'application/pdf': '.pdf',
  'image/jpeg': '.jpg',
  'image/png': '.png',
  'image/webp': '.webp',
  'text/plain': '.txt',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document': '.docx',
}

function createAdminClient() {
  const url = process.env.SUPABASE_URL ?? process.env.NEXT_PUBLIC_SUPABASE_URL
  const key = process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY
  if (!url || !key) throw new Error('Meeting requests are not configured.')
  return createClient(url, key, { auth: { autoRefreshToken: false, persistSession: false } })
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 254
}

function attachmentFilename(file: File, extension: string) {
  const cleaned = file.name.replace(/[/\\]/g, '').replace(/[^\w.\- ]+/g, '').trim().slice(0, 120)
  return cleaned || `attachment${extension}`
}

export async function POST(request: Request) {
  let uploadedPath: string | null = null
  let savedId: string | null = null
  let supabase: ReturnType<typeof createAdminClient>

  try {
    supabase = createAdminClient()
  } catch {
    return Response.json({ error: 'Meeting requests are temporarily unavailable. Please email us directly.' }, { status: 503 })
  }

  try {
    const form = await request.formData()
    if (String(form.get('website') ?? '').trim()) return Response.json({ ok: true })
    if (!process.env.RESEND_API_KEY) {
      return Response.json({ error: 'Meeting requests are temporarily unavailable. Please email us directly.' }, { status: 503 })
    }

    const email = String(form.get('email') ?? '').trim().toLowerCase()
    const availableDate = String(form.get('availableDate') ?? '').trim()
    const message = String(form.get('message') ?? '').trim()

    if (!isValidEmail(email)) return Response.json({ error: 'Enter a valid email address.' }, { status: 400 })
    if (!/^\d{4}-\d{2}-\d{2}$/.test(availableDate)) return Response.json({ error: 'Choose a valid meeting date.' }, { status: 400 })
    const parsedDate = new Date(`${availableDate}T00:00:00.000Z`)
    if (Number.isNaN(parsedDate.getTime()) || parsedDate.toISOString().slice(0, 10) !== availableDate || availableDate < new Date().toISOString().slice(0, 10)) {
      return Response.json({ error: 'Choose today or a future date.' }, { status: 400 })
    }
    if (message.length < 5 || message.length > 3000) return Response.json({ error: 'Add a message between 5 and 3,000 characters.' }, { status: 400 })

    const formFile = form.get('attachment')
    let attachmentPath: string | null = null
    let attachment: { filename: string; content: Buffer } | undefined
    if (formFile instanceof File && formFile.size > 0) {
      const extension = ALLOWED_FILES[formFile.type]
      if (!extension) return Response.json({ error: 'This file type is not supported. Please use PDF, Word, text or an image.' }, { status: 400 })
      if (formFile.size > MAX_FILE_SIZE) return Response.json({ error: 'Attachments must be 5 MB or smaller.' }, { status: 400 })
      const content = Buffer.from(await formFile.arrayBuffer())
      uploadedPath = `${randomUUID()}${extension}`
      const { error: uploadError } = await supabase.storage.from(BUCKET).upload(uploadedPath, content, {
        contentType: formFile.type,
        cacheControl: '3600',
        upsert: false,
      })
      if (uploadError) throw uploadError
      attachmentPath = uploadedPath
      attachment = { filename: attachmentFilename(formFile, extension), content }
    }

    const { data: saved, error: insertError } = await supabase
      .from('meeting_requests')
      .insert({
        email,
        available_date: availableDate,
        message,
        attachment_path: attachmentPath,
      })
      .select('id')
      .single()
    if (insertError) throw insertError
    savedId = String(saved.id)

    const sent = await sendMeetingRequestEmail({
      requestId: savedId,
      email,
      availableDate,
      message,
      attachmentFilename: attachment?.filename,
      attachment: attachment?.content,
    })
    if (!sent.ok) {
      await supabase.from('meeting_requests').delete().eq('id', savedId)
      if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]).catch(() => undefined)
      savedId = null
      uploadedPath = null
      return Response.json({ error: 'We could not send your request. Please try again or email us directly.' }, { status: 502 })
    }

    return Response.json({ ok: true }, { status: 201 })
  } catch {
    if (savedId) await supabase.from('meeting_requests').delete().eq('id', savedId).then(() => undefined, () => undefined)
    if (uploadedPath) await supabase.storage.from(BUCKET).remove([uploadedPath]).catch(() => undefined)
    return Response.json({ error: 'We could not save your request. Please try again or email us directly.' }, { status: 500 })
  }
}
