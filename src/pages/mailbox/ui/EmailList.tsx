import { Inbox } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link } from 'react-router'
import { formatEmailDate } from '../lib/formatEmailDate'
import { getEmailContact } from '../lib/getEmailContact'
import type { DemoEmail } from '../model/demoEmails'
import { mailboxPath } from '../model/mailboxRoutes'
import styles from './EmailList.module.scss'

type EmailListProps = {
  emails: DemoEmail[]
  emptyMessage: string
  folderTitle: string
  unreadEmailIds: number[]
  focusEmailId: number | null
  searchQuery: string
}

export function EmailList({
  emails,
  emptyMessage,
  folderTitle,
  unreadEmailIds,
  focusEmailId,
  searchQuery,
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
      {emails.map((email) => {
        const isUnread =
          email.folder === 'inbox' && unreadEmailIds.includes(email.id)

        return (
          <li key={email.id}>
            <Link
              className={styles.emailRow}
              data-unread={isUnread || undefined}
              ref={focusEmailId === email.id ? focusLink : undefined}
              to={mailboxPath(email.folder, email.id, searchQuery)}
              state={{ fromMailbox: true, fromList: true }}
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
            </Link>
          </li>
        )
      })}
    </ul>
  )
}
