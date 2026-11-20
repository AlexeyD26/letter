import { FileText, Inbox, Mail, Plus, Send } from 'lucide-react'
import styles from './MailboxSidebar.module.scss'

type MailboxSidebarProps = {
  unreadCount: number
}

export function MailboxSidebar({ unreadCount }: MailboxSidebarProps) {
  return (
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
              {unreadCount > 0 && (
                <span
                  className={styles.unreadCount}
                  role="img"
                  aria-label={'Непрочитанных писем — ' + unreadCount}
                >
                  {unreadCount}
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
  )
}
