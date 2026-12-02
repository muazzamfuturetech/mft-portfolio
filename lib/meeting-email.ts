import { Resend } from 'resend'
import { siteConfig } from '@/lib/site'

const VARIABLE_LIMIT = 2000

function escapeHtml(value: string) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
}

function fitVariable(value: string) {
  const note = '\n\n(The full message is saved with the request.)'
  let text = value
  if (escapeHtml(text).length <= VARIABLE_LIMIT) return escapeHtml(text)

  while (text.length > 0 && escapeHtml(`${text.trimEnd()}${note}`).length > VARIABLE_LIMIT) {
    text = text.slice(0, -40)
  }

  return escapeHtml(`${text.trimEnd()}${note}`)
}

export async function sendMeetingRequestEmail(input: {
  requestId: string
  email: string
  availableDate: string
  message: string
  attachmentFilename?: string
  attachment?: Buffer
}) {
  const resend = new Resend(process.env.RESEND_API_KEY)
  const attachmentName = input.attachmentFilename ?? 'None'
  const { data, error } = await resend.emails.send(
    {
      from: siteConfig.meetingFrom,
      to: [siteConfig.meetingInbox],
      replyTo: input.email,
      subject: `Meeting request from ${input.email}`,
      template: {
        id: siteConfig.meetingTemplateId,
        variables: {
          REQUESTER_EMAIL: fitVariable(input.email),
          AVAILABLE_DATE: fitVariable(input.availableDate),
          MESSAGE: fitVariable(input.message),
          ATTACHMENT: fitVariable(attachmentName),
        },
      },
      attachments:
        input.attachment && input.attachmentFilename
          ? [{ filename: input.attachmentFilename, content: input.attachment }]
          : undefined,
    },
    { idempotencyKey: `meeting-request/${input.requestId}` },
  )

  if (error) {
    console.error('Meeting request email failed', { requestId: input.requestId, name: error.name, message: error.message })
    return { ok: false as const }
  }

  console.info('Meeting request email sent', { requestId: input.requestId, emailId: data?.id })
  return { ok: true as const, id: data?.id }
}
