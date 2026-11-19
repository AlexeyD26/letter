import { demoEmails } from './demoEmails'

const storageKey = 'letter.unreadEmailIds'
const initialUnreadIds = demoEmails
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
      return demoEmails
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
