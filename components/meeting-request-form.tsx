'use client'

import Link from 'next/link'
import { useRef, useState, type FormEvent } from 'react'
import { CalendarDays, CheckCircle2, Clock3, LoaderCircle, Paperclip, Send } from 'lucide-react'

const MAX_FILE_SIZE = 5 * 1024 * 1024

export function MeetingRequestForm() {
  const formRef = useRef<HTMLFormElement>(null)
  const [pending, setPending] = useState(false)
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; message: string } | null>(null)
  const today = new Date().toISOString().slice(0, 10)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (pending) return

    const form = event.currentTarget
    const attachment = form.elements.namedItem('attachment') as HTMLInputElement | null
    if (attachment?.files?.[0] && attachment.files[0].size > MAX_FILE_SIZE) {
      setFeedback({ type: 'error', message: 'Please choose a file smaller than 5 MB.' })
      return
    }

    setPending(true)
    setFeedback(null)

    try {
      const response = await fetch('/api/meeting-requests', { method: 'POST', body: new FormData(form) })
      const result = (await response.json()) as { error?: string }
      if (!response.ok) throw new Error(result.error || 'We could not submit your request. Please try again.')
      formRef.current?.reset()
      setFeedback({ type: 'success', message: 'Thanks — your meeting request has been received. We’ll follow up by email.' })
    } catch (error) {
      setFeedback({ type: 'error', message: error instanceof Error ? error.message : 'Something went wrong. Please try again.' })
    } finally {
      setPending(false)
    }
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} className="flex flex-col gap-5" aria-describedby={feedback ? 'meeting-feedback' : undefined}>
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <label htmlFor="meeting-email" className="text-sm font-semibold">Your email</label>
          <input id="meeting-email" name="email" type="email" autoComplete="email" placeholder="you@gmail.com" required maxLength={254} className="h-12 rounded-xl border border-input bg-background px-4 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="available-date" className="text-sm font-semibold">A date that works for you</label>
          <div className="relative">
            <CalendarDays className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" aria-hidden="true" />
            <input id="available-date" name="availableDate" type="date" min={today} required className="h-12 w-full rounded-xl border border-input bg-background pl-11 pr-4 text-sm outline-none transition focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="meeting-message" className="text-sm font-semibold">What would you like to discuss?</label>
        <textarea id="meeting-message" name="message" rows={5} maxLength={3000} required placeholder="Share a little about your idea, project or questions..." className="resize-y rounded-xl border border-input bg-background px-4 py-3 text-sm leading-relaxed outline-none transition placeholder:text-muted-foreground/70 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2" />
      </div>

      <div className="flex flex-col gap-2">
        <label htmlFor="meeting-attachment" className="text-sm font-semibold">Attach a file <span className="font-normal text-muted-foreground">(optional)</span></label>
        <div className="relative flex min-h-12 items-center gap-3 rounded-xl border border-dashed border-input bg-background px-4 py-3 transition-colors hover:border-primary/50">
          <Paperclip className="size-4 shrink-0 text-primary" aria-hidden="true" />
          <input id="meeting-attachment" name="attachment" type="file" accept=".pdf,.png,.jpg,.jpeg,.webp,.txt,.docx" className="min-w-0 flex-1 text-sm text-muted-foreground file:mr-3 file:rounded-md file:border-0 file:bg-secondary file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-secondary-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" />
        </div>
        <p className="text-xs text-muted-foreground">PDF, Word, text or image · up to 5 MB</p>
      </div>

      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute -left-[10000px] h-px w-px overflow-hidden" />

      {feedback && (
        <p id="meeting-feedback" role={feedback.type === 'success' ? 'status' : 'alert'} className={`flex items-start gap-2 rounded-xl p-3 text-sm ${feedback.type === 'success' ? 'bg-emerald-50 text-emerald-800' : 'bg-destructive/10 text-destructive'}`}>
          {feedback.type === 'success' && <CheckCircle2 className="mt-0.5 size-4 shrink-0" aria-hidden="true" />}
          {feedback.message}
        </p>
      )}

      <p className="text-xs leading-relaxed text-muted-foreground">
        Sending this form lets us use your email, message and any file to reply. Read the <Link href="/privacy" className="font-medium text-primary hover:underline">Privacy Policy</Link> and <Link href="/terms" className="font-medium text-primary hover:underline">Terms</Link>.
      </p>
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="flex items-center gap-2 text-xs text-muted-foreground"><Clock3 className="size-4" aria-hidden="true" />We’ll reply by email.</p>
        <button type="submit" disabled={pending} className="inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60">
          {pending ? <><LoaderCircle className="size-4 animate-spin" aria-hidden="true" /> Sending request</> : <>Request a meeting <Send className="size-4" aria-hidden="true" /></>}
        </button>
      </div>
    </form>
  )
}
