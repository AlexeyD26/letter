import { Search } from 'lucide-react'
import { useState } from 'react'
import { Link, Navigate } from 'react-router'
import { getEmailContact } from '../lib/getEmailContact'
import { demoEmails } from '../model/demoEmails'
import { folderTitles } from '../model/mailFolders'
import { useMailboxRoute } from '../model/mailboxRoutes'
import {
  getOutgoingEmails,
  loadOutgoingEmails,
  saveOutgoingEmail,
  type ComposeFields,
  type OutgoingFolder,
} from '../model/outgoingEmails'
import { useUnreadEmails } from '../model/useUnreadEmails'
import { ComposeDialog } from './ComposeDialog'
import { EmailList } from './EmailList'
import { EmailReader } from './EmailReader'
import styles from './MailboxPage.module.scss'
import { MailboxSidebar } from './MailboxSidebar'

export function MailboxPage() {
  const route = useMailboxRoute()
  const { activeFolder, itemId, searchQuery } = route
  const [focusEmailId, setFocusEmailId] = useState<number | null>(null)
  const [outgoing, setOutgoing] = useState(loadOutgoingEmails)
  const folderTitle = folderTitles[activeFolder]
  const folderEmails = [
    ...getOutgoingEmails(outgoing, activeFolder),
    ...demoEmails.filter((email) => email.folder === activeFolder),
  ]
  const selectedEmail =
    activeFolder === 'drafts'
      ? undefined
      : folderEmails.find((email) => String(email.id) === itemId)
  const editingDraft =
    activeFolder === 'drafts'
      ? outgoing.drafts.find((draft) => String(draft.id) === itemId)
      : undefined
  const isComposing = itemId === 'new' || Boolean(editingDraft)
  const isMissingEmail = itemId && !selectedEmail && !isComposing
  const { unreadEmailIds, markUnread } = useUnreadEmails(
    activeFolder === 'inbox' ? (selectedEmail?.id ?? null) : null,
  )
  const searchTerm = searchQuery.trim().toLowerCase()
  const visibleEmails = folderEmails.filter(
    (email) =>
      getEmailContact(email).toLowerCase().includes(searchTerm) ||
      email.subject.toLowerCase().includes(searchTerm),
  )
  const emptyFolderMessage =
    activeFolder === 'drafts' ? 'Черновиков пока нет' : 'Писем пока нет'

  function updateSearch(query: string) {
    setFocusEmailId(null)
    route.updateSearch(query)
  }

  function closeEmail(id: number) {
    setFocusEmailId(id)
    route.closeItem()
  }

  function submitEmail(fields: ComposeFields, folder: OutgoingFolder) {
    try {
      setOutgoing(saveOutgoingEmail(outgoing, fields, folder, editingDraft?.id))
    } catch {
      return false
    }

    route.finishCompose(folder)
    return true
  }

  if (!route.validFolder) {
    return <Navigate to="/inbox" replace />
  }

  return (
    <div className={styles.page}>
      <MailboxSidebar
        activeFolder={activeFolder}
        unreadCount={unreadEmailIds.length}
        searchQuery={searchQuery}
        onCompose={route.startCompose}
      />
      <main className={styles.mailbox}>
        <header className={styles.header}>
          <h1 className={styles.title}>{folderTitle}</h1>
          <div className={styles.search} role="search">
            <Search size={18} aria-hidden="true" />
            <input
              type="search"
              aria-label="Поиск по почте"
              placeholder={
                activeFolder === 'inbox'
                  ? 'Отправитель или тема'
                  : 'Получатель или тема'
              }
              value={searchQuery}
              onChange={(event) => updateSearch(event.target.value)}
            />
          </div>
        </header>
        {isMissingEmail ? (
          <div className={styles.missingEmail}>
            <h2>Письмо не найдено</h2>
            <Link to={route.listPath} replace>
              К списку
            </Link>
          </div>
        ) : selectedEmail ? (
          <EmailReader
            key={selectedEmail.id}
            email={selectedEmail}
            onClose={() => closeEmail(selectedEmail.id)}
            onMarkUnread={
              activeFolder === 'inbox'
                ? () => {
                    markUnread(selectedEmail.id)
                    closeEmail(selectedEmail.id)
                  }
                : undefined
            }
          />
        ) : (
          <EmailList
            emails={visibleEmails}
            folderTitle={folderTitle}
            emptyMessage={searchTerm ? 'Ничего не найдено' : emptyFolderMessage}
            unreadEmailIds={unreadEmailIds}
            focusEmailId={focusEmailId}
            searchQuery={searchQuery}
          />
        )}
      </main>
      {isComposing && (
        <ComposeDialog
          key={itemId}
          draft={editingDraft}
          onSubmit={submitEmail}
          onClose={route.closeItem}
        />
      )}
    </div>
  )
}
