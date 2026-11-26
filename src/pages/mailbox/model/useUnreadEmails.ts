import { useEffect, useState } from 'react'
import { loadUnreadEmailIds, saveUnreadEmailIds } from './unreadEmails'

export function useUnreadEmails(openedEmailId: number | null) {
  const [ids, setIds] = useState(() =>
    loadUnreadEmailIds().filter((id) => id !== openedEmailId),
  )
  const [previousId, setPreviousId] = useState(openedEmailId)

  if (previousId !== openedEmailId) {
    setPreviousId(openedEmailId)
    if (openedEmailId !== null && ids.includes(openedEmailId)) {
      setIds(ids.filter((id) => id !== openedEmailId))
    }
  }

  useEffect(() => {
    saveUnreadEmailIds(ids)
  }, [ids])

  function markUnread(emailId: number) {
    setIds((current) =>
      current.includes(emailId) ? current : [...current, emailId],
    )
  }

  return { unreadEmailIds: ids, markUnread }
}
