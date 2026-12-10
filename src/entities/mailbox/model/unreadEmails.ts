import { demoEmails } from './demoEmails'
import { isExtraInboxId } from './largeInbox'

export const unreadEmailStorageKey = 'letter.unreadEmailIds'
const inboxEmails = demoEmails.filter((email) => email.folder === 'inbox')
const initialUnreadIds = inboxEmails
  .filter((email) => email.unread)
  .map((email) => email.id)

export function loadUnreadEmailIds(fallback = initialUnreadIds) {
  try {
    const savedIds: unknown = JSON.parse(
      localStorage.getItem(unreadEmailStorageKey) ?? 'null',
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
    return fallback
  }

  return initialUnreadIds
}

export function saveUnreadEmailIds(ids: readonly number[]) {
  try {
    localStorage.setItem(unreadEmailStorageKey, JSON.stringify(ids))
  } catch {
    return
  }
}
