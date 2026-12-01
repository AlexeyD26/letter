import type { Ref } from 'react'
import { Link } from 'react-router'
import { formatEmailDate } from '../lib/formatEmailDate'
import { getEmailContact } from '../lib/getEmailContact'
import type { DemoEmail } from '../model/demoEmails'
import { mailboxPath } from '../model/mailboxRoutes'
import styles from './EmailList.module.scss'

type EmailRowProps = {
  email: DemoEmail
  isUnread: boolean
  searchQuery: string
  largeDemo: boolean
  linkRef?: Ref<HTMLAnchorElement>
}

export function EmailRow({
  email,
  isUnread,
  searchQuery,
  largeDemo,
  linkRef,
}: EmailRowProps) {
  return (
    <Link
      className={styles.emailRow}
      data-unread={isUnread || undefined}
      ref={linkRef}
      to={mailboxPath(email.folder, email.id, searchQuery, largeDemo)}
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
  )
}
