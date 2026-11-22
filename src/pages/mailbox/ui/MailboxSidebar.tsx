import { FileText, Inbox, Mail, Plus, Send } from 'lucide-react'
import { folderTitles, type MailFolder } from '../model/mailFolders'
import styles from './MailboxSidebar.module.scss'

const folders = [
  { id: 'inbox', Icon: Inbox },
  { id: 'sent', Icon: Send },
  { id: 'drafts', Icon: FileText },
] as const

type MailboxSidebarProps = {
  activeFolder: MailFolder
  unreadCount: number
  onCompose: () => void
  onSelectFolder: (folder: MailFolder) => void
}

export function MailboxSidebar({
  activeFolder,
  unreadCount,
  onCompose,
  onSelectFolder,
}: MailboxSidebarProps) {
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
              <button
                className={styles.folder}
                type="button"
                aria-current={activeFolder === id ? 'page' : undefined}
                onClick={() => onSelectFolder(id)}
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
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  )
}
