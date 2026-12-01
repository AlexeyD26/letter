import { Search } from 'lucide-react'
import { useMemo, useRef, useState } from 'react'
import { Link, Navigate } from 'react-router'
import { getEmailContact } from '../lib/getEmailContact'
import { demoEmails } from '../model/demoEmails'
import { createLargeInbox, isExtraInboxId } from '../model/largeInbox'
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
import { VirtualEmailList } from './VirtualEmailList'

export function MailboxPage() {
  const route = useMailboxRoute()
  const { activeFolder, itemId, searchQuery, largeDemo } = route
  const [focusEmailId, setFocusEmailId] = useState<number | null>(null)
  const [outgoing, setOutgoing] = useState(loadOutgoingEmails)
  const scrollPositions = useRef(new Map<string, number>())
  const folderTitle = folderTitles[activeFolder]
  const demoFolderEmails = useMemo(
    () =>
      largeDemo && activeFolder === 'inbox'
        ? createLargeInbox()
        : demoEmails.filter((email) => email.folder === activeFolder),
    [activeFolder, largeDemo],
  )
  const folderEmails = [
    ...getOutgoingEmails(outgoing, activeFolder),
    ...demoFolderEmails,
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
        unreadCount={
          largeDemo
            ? unreadEmailIds.length
            : unreadEmailIds.filter((id) => !isExtraInboxId(id)).length
        }
        largeDemo={largeDemo}
        searchQuery={searchQuery}
        onCompose={route.startCompose}
      />
      <main className={styles.mailbox}>
        <header className={styles.header}>
          <div className={styles.titleGroup}>
            <h1 className={styles.title}>{folderTitle}</h1>
            {activeFolder === 'inbox' && (
              <button
                className={styles.demoToggle}
                type="button"
                aria-pressed={largeDemo}
                onClick={route.toggleLargeDemo}
              >
                Демо на 10 000 писем
              </button>
            )}
          </div>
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
        ) : largeDemo &&
          activeFolder === 'inbox' &&
          visibleEmails.length > 0 ? (
          <VirtualEmailList
            key={route.listPath}
            emails={visibleEmails}
            unreadEmailIds={unreadEmailIds}
            focusEmailId={focusEmailId}
            searchQuery={searchQuery}
            getInitialOffset={() =>
              scrollPositions.current.get(route.listPath) ?? 0
            }
            onScrollOffset={(offset) =>
              scrollPositions.current.set(route.listPath, offset)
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
            largeDemo={largeDemo}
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
