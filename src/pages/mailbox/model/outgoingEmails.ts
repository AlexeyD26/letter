import type { DemoEmail } from './demoEmails'
import type { MailFolder } from './mailFolders'

export type ComposeFields = {
  recipient: string
  subject: string
  body: string
}

export type OutgoingEmail = ComposeFields & {
  id: number
  date: string
}

export type OutgoingFolder = 'drafts' | 'sent'

type OutgoingEmails = Record<OutgoingFolder, OutgoingEmail[]>

const storageKey = 'letter.outgoing'
const legacyDraftsKey = 'letter.drafts'

function isOutgoingEmail(value: unknown): value is OutgoingEmail {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const draft = value as Partial<OutgoingEmail>
  return (
    Number.isSafeInteger(draft.id) &&
    typeof draft.recipient === 'string' &&
    typeof draft.subject === 'string' &&
    typeof draft.body === 'string' &&
    typeof draft.date === 'string' &&
    Number.isFinite(Date.parse(draft.date))
  )
}

function parseEmails(value: unknown): OutgoingEmail[] {
  return Array.isArray(value) ? value.filter(isOutgoingEmail) : []
}

export function loadOutgoingEmails(): OutgoingEmails {
  try {
    const raw = localStorage.getItem(storageKey)

    if (raw === null) {
      const legacy: unknown = JSON.parse(
        localStorage.getItem(legacyDraftsKey) ?? '[]',
      )
      return { drafts: parseEmails(legacy), sent: [] }
    }

    const saved: Partial<OutgoingEmails> | null = JSON.parse(raw)
    return {
      drafts: parseEmails(saved?.drafts),
      sent: parseEmails(saved?.sent),
    }
  } catch {
    return { drafts: [], sent: [] }
  }
}

export function getOutgoingEmails(
  outgoing: OutgoingEmails,
  folder: MailFolder,
): DemoEmail[] {
  if (folder === 'inbox') {
    return []
  }

  return outgoing[folder].map((email) => ({
    ...email,
    folder,
    sender: 'Вы',
    unread: false,
  }))
}

export function saveOutgoingEmail(
  outgoing: OutgoingEmails,
  fields: ComposeFields,
  folder: OutgoingFolder,
  draftId?: number,
): OutgoingEmails {
  const id =
    draftId ??
    [...outgoing.drafts, ...outgoing.sent].reduce(
      (next, email) => Math.max(next, email.id + 1),
      Date.now(),
    )
  const email = { ...fields, id, date: new Date().toISOString() }
  const remainingDrafts = outgoing.drafts.filter((draft) => draft.id !== id)
  const updated =
    folder === 'drafts'
      ? { ...outgoing, drafts: [email, ...remainingDrafts] }
      : { drafts: remainingDrafts, sent: [email, ...outgoing.sent] }

  localStorage.setItem(storageKey, JSON.stringify(updated))
  return updated
}
