import {
  ArrowLeft,
  FileText,
  Inbox,
  Mail,
  Plus,
  Search,
  Send,
} from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { demoEmails } from '../model/demoEmails'
import { loadUnreadEmailIds, saveUnreadEmailIds } from '../model/unreadEmails'
import styles from './MailboxPage.module.scss'

const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})

export function MailboxPage() {
  const [selectedEmailId, setSelectedEmailId] = useState<number | null>(null)
  const lastOpenedEmailId = useRef<number | null>(null)
  const selectedEmail = demoEmails.find((email) => email.id === selectedEmailId)
  const [unreadEmailIds, setUnreadEmailIds] = useState(loadUnreadEmailIds)

  useEffect(() => {
    saveUnreadEmailIds(unreadEmailIds)
  }, [unreadEmailIds])

  function openEmail(id: number) {
    setSelectedEmailId(id)
    setUnreadEmailIds((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : ids,
    )
  }

  function closeEmail(id: number) {
    lastOpenedEmailId.current = id
    setSelectedEmailId(null)
  }

  function markEmailUnread(id: number) {
    setUnreadEmailIds((ids) => (ids.includes(id) ? ids : [...ids, id]))
    closeEmail(id)
  }

  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>
          <span className={styles.logoIcon}>
            <Mail size={20} aria-hidden="true" />
          </span>
          Letter
        </div>
        <button className={styles.composeButton} type="button" disabled>
          <Plus size={18} aria-hidden="true" />
          Написать
        </button>
        <nav aria-label="Почтовые папки">
          <ul className={styles.folders}>
            <li>
              <span
                className={`${styles.folder} ${styles.activeFolder}`}
                aria-current="page"
              >
                <Inbox size={18} aria-hidden="true" />
                Входящие
                {unreadEmailIds.length > 0 && (
                  <span
                    className={styles.unreadCount}
                    role="img"
                    aria-label={
                      'Непрочитанных писем — ' + unreadEmailIds.length
                    }
                  >
                    {unreadEmailIds.length}
                  </span>
                )}
              </span>
            </li>
            <li>
              <button className={styles.folder} type="button" disabled>
                <Send size={18} aria-hidden="true" />
                Отправленные
              </button>
            </li>
            <li>
              <button className={styles.folder} type="button" disabled>
                <FileText size={18} aria-hidden="true" />
                Черновики
              </button>
            </li>
          </ul>
        </nav>
      </aside>
      <main className={styles.mailbox}>
        <header className={styles.header}>
          <h1 className={styles.title}>Входящие</h1>
          <div className={styles.search}>
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              aria-label="Поиск по почте"
              placeholder="Поиск по почте"
              disabled
            />
          </div>
        </header>
        {selectedEmail ? (
          <article className={styles.reader}>
            <div className={styles.readerActions}>
              <button
                className={styles.readerButton}
                type="button"
                autoFocus
                onClick={() => closeEmail(selectedEmail.id)}
              >
                <ArrowLeft size={16} aria-hidden="true" />К списку
              </button>
              <button
                className={styles.readerButton}
                type="button"
                onClick={() => markEmailUnread(selectedEmail.id)}
              >
                Отметить непрочитанным
              </button>
            </div>
            <h2 className={styles.readerSubject}>{selectedEmail.subject}</h2>
            <div className={styles.readerMeta}>
              <span>{selectedEmail.sender}</span>
              <time className={styles.emailDate} dateTime={selectedEmail.date}>
                {dateFormatter.format(new Date(selectedEmail.date))}
              </time>
            </div>
            <p className={styles.readerBody}>{selectedEmail.body}</p>
          </article>
        ) : demoEmails.length > 0 ? (
          <ul className={styles.emailList} aria-label="Входящие письма">
            {demoEmails.map((email) => {
              const isUnread = unreadEmailIds.includes(email.id)

              return (
                <li key={email.id}>
                  <button
                    className={styles.emailRow}
                    data-unread={isUnread || undefined}
                    type="button"
                    onClick={() => openEmail(email.id)}
                    ref={(button) => {
                      if (button && lastOpenedEmailId.current === email.id) {
                        button.focus()
                        lastOpenedEmailId.current = null
                      }
                    }}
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
                      <span className={styles.emailSubject}>
                        {email.subject}
                      </span>
                      <span className={styles.emailPreview}>
                        {email.body.split('\n')[0]}
                      </span>
                    </span>
                    <time className={styles.emailDate} dateTime={email.date}>
                      {dateFormatter.format(new Date(email.date))}
                    </time>
                  </button>
                </li>
              )
            })}
          </ul>
        ) : (
          <div className={styles.emptyState}>
            <span className={styles.emptyIcon}>
              <Inbox size={32} strokeWidth={1.5} aria-hidden="true" />
            </span>
            <h2 className={styles.emptyTitle}>Писем пока нет</h2>
          </div>
        )}
      </main>
    </div>
  )
}
