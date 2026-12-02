import type { Ref } from 'react'
import { Link } from 'react-router'
import { formatEmailDate } from '../lib/formatEmailDate'
import { getEmailContact } from '../lib/getEmailContact'
import type { DemoEmail } from '../model/demoEmails'
import { mailboxPath } from '../model/mailboxRoutes'
import styles from './EmailList.module.scss'

export type EmailSelection = {
  ids: ReadonlySet<number>
  onToggle: (id: number) => void
}

type EmailRowProps = {
  email: DemoEmail
  isUnread: boolean
  searchQuery: string
  largeDemo: boolean
  selection?: EmailSelection
  linkRef?: Ref<HTMLAnchorElement>
}

export function EmailRow({
  email,
  isUnread,
  searchQuery,
  largeDemo,
  linkRef,
  selection,
}: EmailRowProps) {
  const link = (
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

  if (!selection) {
    return link
  }

  const isSelected = selection.ids.has(email.id)

  return (
    <div
      className={styles.rowWithSelection}
      data-selected={isSelected || undefined}
    >
      <label className={styles.rowSelection}>
        <input
          type="checkbox"
          aria-label={'Выбрать письмо «' + (email.subject || 'Без темы') + '»'}
          checked={isSelected}
          onChange={() => selection.onToggle(email.id)}
        />
      </label>
      {link}
    </div>
  )
}
