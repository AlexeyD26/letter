import { FileText, Inbox, Mail, Plus, Send } from 'lucide-react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router'
import {
  folderTitles,
  selectRegularUnreadCount,
  selectTotalUnreadCount,
  type MailFolder,
} from '@/entities/mailbox'
import { mailboxPath } from '../model/mailboxRoutes'
import styles from './MailboxSidebar.module.scss'

const folders = [
  { id: 'inbox', Icon: Inbox },
  { id: 'sent', Icon: Send },
  { id: 'drafts', Icon: FileText },
] as const

type MailboxSidebarProps = {
  activeFolder: MailFolder
  onCompose: () => void
  searchQuery: string
  largeDemo: boolean
}

export function MailboxSidebar({
  activeFolder,
  onCompose,
  searchQuery,
  largeDemo,
}: MailboxSidebarProps) {
  const unreadCount = useSelector(
    largeDemo ? selectTotalUnreadCount : selectRegularUnreadCount,
  )

  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <span className={styles.logoIcon}>
          <Mail size={20} aria-hidden="true" />
        </span>
        Letter
      </div>
      <button
        className={styles.composeButton}
        type="button"
        onClick={onCompose}
      >
        <Plus size={18} aria-hidden="true" />
        Написать
      </button>
      <nav aria-label="Почтовые папки">
        <ul className={styles.folders}>
          {folders.map(({ id, Icon }) => (
            <li key={id}>
              <Link
                className={styles.folder}
                aria-current={activeFolder === id ? 'page' : undefined}
                to={mailboxPath(
                  id,
                  undefined,
                  id === activeFolder ? searchQuery : '',
                  largeDemo,
                )}
              >
                <Icon size={18} aria-hidden="true" />
                {folderTitles[id]}
                {id === 'inbox' && unreadCount > 0 && (
                  <span
                    className={styles.unreadCount}
                    role="img"
                    aria-label={'Непрочитанных писем — ' + unreadCount}
                  >
                    {unreadCount}
                  </span>
                )}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
