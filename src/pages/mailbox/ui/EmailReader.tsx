import { ArrowLeft } from 'lucide-react'
import { formatEmailDate } from '../lib/formatEmailDate'
import { getEmailContact } from '../lib/getEmailContact'
import type { DemoEmail } from '../model/demoEmails'
import styles from './EmailReader.module.scss'

type EmailReaderProps = {
  email: DemoEmail
  onClose: () => void
  onMarkUnread?: () => void
}

export function EmailReader({
  email,
  onClose,
  onMarkUnread,
}: EmailReaderProps) {
  return (
    <article className={styles.reader}>
      <div className={styles.readerActions}>
        <button
          className={styles.readerButton}
          type="button"
          autoFocus
          onClick={onClose}
        >
          <ArrowLeft size={16} aria-hidden="true" />К списку
        </button>
        {onMarkUnread && (
          <button
            className={styles.readerButton}
            type="button"
            onClick={onMarkUnread}
          >
            Отметить непрочитанным
          </button>
        )}
      </div>
      <h2 className={styles.readerSubject}>{email.subject}</h2>
      <div className={styles.readerMeta}>
        <span>
          {email.folder === 'inbox' ? 'От: ' : 'Кому: '}
          {getEmailContact(email)}
        </span>
        <time className={styles.emailDate} dateTime={email.date}>
          {formatEmailDate(email.date)}
        </time>
      </div>
      <p className={styles.readerBody}>{email.body}</p>
    </article>
  )
}
