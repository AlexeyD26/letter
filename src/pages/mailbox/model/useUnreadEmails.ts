import { useEffect, useState } from 'react'
import { loadUnreadEmailIds, saveUnreadEmailIds } from './unreadEmails'

export function useUnreadEmails(openedEmailId: number | null) {
  const [ids, setIds] = useState(
    () => new Set(loadUnreadEmailIds().filter((id) => id !== openedEmailId)),
  )
  const [previousId, setPreviousId] = useState(openedEmailId)

  if (previousId !== openedEmailId) {
    setPreviousId(openedEmailId)
    if (openedEmailId !== null && ids.has(openedEmailId)) {
      const next = new Set(ids)
      next.delete(openedEmailId)
      setIds(next)
    }
  }

  useEffect(() => {
    saveUnreadEmailIds(ids)
  }, [ids])

  function setUnread(emailIds: Iterable<number>, unread: boolean) {
    setIds((current) => {
      const next = new Set(current)

      for (const id of emailIds) {
        if (unread) {
          next.add(id)
        } else {
          next.delete(id)
        }
      }

      return next
    })
  }

  return { unreadEmailIds: ids, setUnread }
}
