import { FileText, Inbox, Mail, Plus, Search, Send } from 'lucide-react'
import styles from './MailboxPage.module.scss'

export function MailboxPage() {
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
        <div className={styles.emptyState}>
          <span className={styles.emptyIcon}>
            <Inbox size={32} strokeWidth={1.5} aria-hidden="true" />
          </span>
          <h2 className={styles.emptyTitle}>Здесь будут письма</h2>
          <p className={styles.emptyDescription}>
            Входящие сообщения появятся в этом списке.
          </p>
        </div>
      </main>
    </div>
  )
}
