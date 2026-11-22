import { Inbox } from 'lucide-react'
import { formatEmailDate } from '../lib/formatEmailDate'
import { getEmailContact } from '../lib/getEmailContact'
import type { DemoEmail } from '../model/demoEmails'
import styles from './EmailList.module.scss'

type EmailListProps = {
  emails: DemoEmail[]
  emptyMessage: string
  folderTitle: string
  unreadEmailIds: number[]
  focusEmailId: number | null
  onOpen: (id: number) => void
}

export function EmailList({
  emails,
  emptyMessage,
  folderTitle,
  unreadEmailIds,
  focusEmailId,
  onOpen,
}: EmailListProps) {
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
      {emails.map((email) => {
        const isUnread =
          email.folder === 'inbox' && unreadEmailIds.includes(email.id)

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
                {getEmailContact(email) || 'Без получателя'}
              </span>
              <span className={styles.emailContent}>
                <span className={styles.emailSubject}>
                  {email.subject || 'Без темы'}
                </span>
                <span className={styles.emailPreview}>
                  {email.body.trimStart().split('\n')[0]}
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
