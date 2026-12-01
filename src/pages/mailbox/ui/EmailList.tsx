import { Inbox } from 'lucide-react'
import { useEffect, useRef } from 'react'
import type { DemoEmail } from '../model/demoEmails'
import { EmailRow } from './EmailRow'
import styles from './EmailList.module.scss'

type EmailListProps = {
  emails: DemoEmail[]
  emptyMessage: string
  folderTitle: string
  unreadEmailIds: number[]
  focusEmailId: number | null
  searchQuery: string
  largeDemo: boolean
}

export function EmailList({
  emails,
  emptyMessage,
  folderTitle,
  unreadEmailIds,
  focusEmailId,
  searchQuery,
  largeDemo,
}: EmailListProps) {
  const focusLink = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    focusLink.current?.focus()
  }, [focusEmailId])

  if (emails.length === 0) {
    return (
      <div className={styles.emptyState}>
        <span className={styles.emptyIcon}>
          <Inbox size={32} strokeWidth={1.5} aria-hidden="true" />
        </span>
        <h2 className={styles.emptyTitle}>{emptyMessage}</h2>
      </div>
    )
  }

  return (
    <ul className={styles.emailList} aria-label={folderTitle}>
      {emails.map((email) => (
        <li key={email.id}>
          <EmailRow
            email={email}
            isUnread={
              email.folder === 'inbox' && unreadEmailIds.includes(email.id)
            }
            linkRef={focusEmailId === email.id ? focusLink : undefined}
            searchQuery={searchQuery}
            largeDemo={largeDemo}
          />
        </li>
      ))}
    </ul>
  )
}
