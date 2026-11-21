import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { demoEmails } from '../model/demoEmails'
import { loadUnreadEmailIds, saveUnreadEmailIds } from '../model/unreadEmails'
import { EmailReader } from './EmailReader'
import { InboxList } from './InboxList'
import styles from './MailboxPage.module.scss'
import { MailboxSidebar } from './MailboxSidebar'

export function MailboxPage() {
  const [selectedEmailId, setSelectedEmailId] = useState<number | null>(null)
  const [focusEmailId, setFocusEmailId] = useState<number | null>(null)
  const selectedEmail = demoEmails.find((email) => email.id === selectedEmailId)
  const [unreadEmailIds, setUnreadEmailIds] = useState(loadUnreadEmailIds)
  const [searchQuery, setSearchQuery] = useState('')
  const searchTerm = searchQuery.trim().toLowerCase()
  const visibleEmails = demoEmails.filter(
    (email) =>
      email.sender.toLowerCase().includes(searchTerm) ||
      email.subject.toLowerCase().includes(searchTerm),
  )

  useEffect(() => {
    saveUnreadEmailIds(unreadEmailIds)
  }, [unreadEmailIds])

  function updateSearch(query: string) {
    setSearchQuery(query)
    setSelectedEmailId(null)
    setFocusEmailId(null)
  }

  function openEmail(id: number) {
    setSelectedEmailId(id)
    setUnreadEmailIds((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : ids,
    )
  }

  function closeEmail(id: number) {
    setFocusEmailId(id)
    setSelectedEmailId(null)
  }

  function markEmailUnread(id: number) {
    setUnreadEmailIds((ids) => (ids.includes(id) ? ids : [...ids, id]))
    closeEmail(id)
  }

  return (
    <div className={styles.page}>
      <MailboxSidebar unreadCount={unreadEmailIds.length} />
      <main className={styles.mailbox}>
        <header className={styles.header}>
          <h1 className={styles.title}>Входящие</h1>
          <div className={styles.search} role="search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              aria-label="Поиск по почте"
              placeholder="Отправитель или тема"
              value={searchQuery}
              onChange={(event) => updateSearch(event.target.value)}
            />
          </div>
        </header>
        {selectedEmail ? (
          <EmailReader
            email={selectedEmail}
            onClose={() => closeEmail(selectedEmail.id)}
            onMarkUnread={() => markEmailUnread(selectedEmail.id)}
          />
        ) : (
          <InboxList
            emails={visibleEmails}
            emptyMessage={searchTerm ? 'Ничего не найдено' : 'Писем пока нет'}
            unreadEmailIds={unreadEmailIds}
            focusEmailId={focusEmailId}
            onOpen={openEmail}
          />
        )}
      </main>
    </div>
  )
}
