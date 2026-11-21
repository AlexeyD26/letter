import { Inbox } from 'lucide-react'
import { formatEmailDate } from '../lib/formatEmailDate'
import type { DemoEmail } from '../model/demoEmails'
import styles from './InboxList.module.scss'

type InboxListProps = {
  emails: DemoEmail[]
  emptyMessage: string
  unreadEmailIds: number[]
  focusEmailId: number | null
  onOpen: (id: number) => void
}

export function InboxList({
  emails,
  emptyMessage,
  unreadEmailIds,
  focusEmailId,
  onOpen,
}: InboxListProps) {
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
    <ul className={styles.emailList} aria-label="Входящие письма">
      {emails.map((email) => {
        const isUnread = unreadEmailIds.includes(email.id)

        return (
          <li key={email.id}>
            <button
              className={styles.emailRow}
              data-unread={isUnread || undefined}
              type="button"
              autoFocus={focusEmailId === email.id}
              onClick={() => onOpen(email.id)}
            >
              <span className={styles.emailSender}>
                {isUnread && (
                  <span
                    className={styles.unreadDot}
                    role="img"
                    aria-label="Непрочитанное письмо"
                  />
                )}
                {email.sender}
              </span>
              <span className={styles.emailContent}>
                <span className={styles.emailSubject}>{email.subject}</span>
                <span className={styles.emailPreview}>
                  {email.body.split('\n')[0]}
                </span>
              </span>
              <time className={styles.emailDate} dateTime={email.date}>
                {formatEmailDate(email.date)}
              </time>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
