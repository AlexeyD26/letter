import { demoEmails } from './demoEmails'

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
      return inboxEmails
        .filter((email) => savedIds.includes(email.id))
        .map((email) => email.id)
    }
  } catch {
    return initialUnreadIds
  }

  return initialUnreadIds
}

export function saveUnreadEmailIds(ids: number[]) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(ids))
  } catch {
    return
  }
}
