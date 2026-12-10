import { Inbox } from 'lucide-react'
import type { DemoEmail } from '@/entities/mailbox'
import { EmailRow, type EmailSelection } from './EmailRow'
import styles from './EmailList.module.scss'

type EmailListProps = {
  emails: DemoEmail[]
  emptyMessage: string
  folderTitle: string
  unreadEmailIds: ReadonlySet<number>
  focusEmailId: number | null
  restoreFocus: (link: HTMLAnchorElement | null) => void
  selection?: EmailSelection
  searchQuery: string
  largeDemo: boolean
}

export function EmailList({
  emails,
  emptyMessage,
  folderTitle,
  unreadEmailIds,
  focusEmailId,
  restoreFocus,
  selection,
  searchQuery,
  largeDemo,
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
      {emails.map((email) => (
        <li key={email.id}>
          <EmailRow
            email={email}
            isUnread={email.folder === 'inbox' && unreadEmailIds.has(email.id)}
            linkRef={focusEmailId === email.id ? restoreFocus : undefined}
            selection={selection}
            searchQuery={searchQuery}
            largeDemo={largeDemo}
          />
        </li>
      ))}
    </ul>
  )
}
