import { Search } from 'lucide-react'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { useDispatch } from 'react-redux'
import { Link, Navigate } from 'react-router'
import {
  createLargeInbox,
  demoEmails,
  folderTitles,
  updateReadStatus,
  type UnreadDispatch,
} from '@/entities/mailbox'
import { getEmailContact } from '../lib/getEmailContact'
import { useMailboxRoute } from '../model/mailboxRoutes'
import {
  getOutgoingEmails,
  loadOutgoingEmails,
  saveOutgoingEmail,
  type ComposeFields,
  type OutgoingFolder,
} from '../model/outgoingEmails'
import { ComposeDialog } from './ComposeDialog'
import { EmailReader } from './EmailReader'
import styles from './MailboxPage.module.scss'
import { MailboxSidebar } from './MailboxSidebar'
import { MailboxList } from './MailboxList'

export function MailboxPage() {
  const route = useMailboxRoute()
  const dispatch = useDispatch<UnreadDispatch>()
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
  const folderEmails = useMemo(
    () => [...getOutgoingEmails(outgoing, activeFolder), ...demoFolderEmails],
    [outgoing, activeFolder, demoFolderEmails],
  )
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
  const openedInboxId = activeFolder === 'inbox' ? selectedEmail?.id : undefined

  useEffect(() => {
    if (openedInboxId !== undefined) {
      dispatch(updateReadStatus({ ids: [openedInboxId], unread: false }))
    }
  }, [dispatch, openedInboxId])

  const searchTerm = searchQuery.trim().toLowerCase()
  const visibleEmails = useMemo(
    () =>
      searchTerm
        ? folderEmails.filter(
            (email) =>
              getEmailContact(email).toLowerCase().includes(searchTerm) ||
              email.subject.toLowerCase().includes(searchTerm),
          )
        : folderEmails,
    [folderEmails, searchTerm],
  )
  const emptyFolderMessage =
    activeFolder === 'drafts' ? 'Черновиков пока нет' : 'Писем пока нет'

  function updateSearch(query: string) {
    setFocusEmailId(null)
    route.updateSearch(query)
  }

  const restoreFocus = useCallback(
    (link: HTMLAnchorElement | null) => {
      if (link) {
        link.focus({ preventScroll: largeDemo && activeFolder === 'inbox' })
        setFocusEmailId(null)
      }
    },
    [largeDemo, activeFolder],
  )

  function closeEmail(id: number) {
    setFocusEmailId(visibleEmails.some((email) => email.id === id) ? id : null)
    route.closeItem()
  }

  async function submitEmail(fields: ComposeFields, folder: OutgoingFolder) {
    setOutgoing(await saveOutgoingEmail(fields, folder, editingDraft))
    route.finishCompose(folder)
  }

  if (!route.validFolder) {
    return <Navigate to="/inbox" replace />
  }

  return (
    <div className={styles.page}>
      <MailboxSidebar
        activeFolder={activeFolder}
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
                    dispatch(
                      updateReadStatus({
                        ids: [selectedEmail.id],
                        unread: true,
                      }),
                    )
                    closeEmail(selectedEmail.id)
                  }
                : undefined
            }
          />
        ) : (
          <MailboxList
            key={route.listPath}
            activeFolder={activeFolder}
            emails={visibleEmails}
            emptyMessage={searchTerm ? 'Ничего не найдено' : emptyFolderMessage}
            focusEmailId={focusEmailId}
            restoreFocus={restoreFocus}
            searchQuery={searchQuery}
            largeDemo={largeDemo}
            getInitialOffset={() =>
              scrollPositions.current.get(route.listPath) ?? 0
            }
            onScrollOffset={(offset) =>
              scrollPositions.current.set(route.listPath, offset)
            }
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
