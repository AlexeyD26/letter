import { demoEmails } from './demoEmails'
import { isExtraInboxId } from './largeInbox'

const storageKey = 'letter.unreadEmailIds'
const inboxEmails = demoEmails.filter((email) => email.folder === 'inbox')
const initialUnreadIds = inboxEmails
  .filter((email) => email.unread)
  .map((email) => email.id)

export function loadUnreadEmailIds() {
  try {
    const savedIds: unknown = JSON.parse(
      localStorage.getItem(storageKey) ?? 'null',
    )

    if (
      Array.isArray(savedIds) &&
      savedIds.every((id) => typeof id === 'number')
    ) {
      return [...new Set(savedIds)].filter(
        (id) =>
          isExtraInboxId(id) || inboxEmails.some((email) => email.id === id),
      )
    }
  } catch {
    return initialUnreadIds
  }

  return initialUnreadIds
}

export function saveUnreadEmailIds(ids: ReadonlySet<number>) {
  try {
    localStorage.setItem(storageKey, JSON.stringify([...ids]))
  } catch {
    return
  }
}
