import { Search } from 'lucide-react'
import { useEffect, useState } from 'react'
import { getEmailContact } from '../lib/getEmailContact'
import { demoEmails } from '../model/demoEmails'
import { folderTitles, type MailFolder } from '../model/mailFolders'
import {
  getOutgoingEmails,
  loadOutgoingEmails,
  saveOutgoingEmail,
  type ComposeFields,
  type OutgoingEmail,
  type OutgoingFolder,
} from '../model/outgoingEmails'
import { loadUnreadEmailIds, saveUnreadEmailIds } from '../model/unreadEmails'
import { ComposeDialog } from './ComposeDialog'
import { EmailList } from './EmailList'
import { EmailReader } from './EmailReader'
import styles from './MailboxPage.module.scss'
import { MailboxSidebar } from './MailboxSidebar'

export function MailboxPage() {
  const [activeFolder, setActiveFolder] = useState<MailFolder>('inbox')
  const [selectedEmailId, setSelectedEmailId] = useState<number | null>(null)
  const [focusEmailId, setFocusEmailId] = useState<number | null>(null)
  const [unreadEmailIds, setUnreadEmailIds] = useState(loadUnreadEmailIds)
  const [searchQuery, setSearchQuery] = useState('')
  const [outgoing, setOutgoing] = useState(loadOutgoingEmails)
  const [editingDraft, setEditingDraft] = useState<
    OutgoingEmail | 'new' | null
  >(null)
  const folderTitle = folderTitles[activeFolder]
  const folderEmails = [
    ...getOutgoingEmails(outgoing, activeFolder),
    ...demoEmails.filter((email) => email.folder === activeFolder),
  ]
  const selectedEmail = folderEmails.find(
    (email) => email.id === selectedEmailId,
  )
  const searchTerm = searchQuery.trim().toLowerCase()
  const visibleEmails = folderEmails.filter(
    (email) =>
      getEmailContact(email).toLowerCase().includes(searchTerm) ||
      email.subject.toLowerCase().includes(searchTerm),
  )
  const emptyFolderMessage =
    activeFolder === 'drafts' ? 'Черновиков пока нет' : 'Писем пока нет'

  useEffect(() => {
    saveUnreadEmailIds(unreadEmailIds)
  }, [unreadEmailIds])

  function updateSearch(query: string) {
    setSearchQuery(query)
    setSelectedEmailId(null)
    setFocusEmailId(null)
  }

  function selectFolder(folder: MailFolder) {
    if (folder === activeFolder) {
      setSelectedEmailId(null)
      setFocusEmailId(null)
      return
    }

    setActiveFolder(folder)
    updateSearch('')
  }

  function openEmail(id: number) {
    if (activeFolder === 'drafts') {
      setEditingDraft(outgoing.drafts.find((draft) => draft.id === id) ?? null)
      return
    }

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

  function submitEmail(fields: ComposeFields, folder: OutgoingFolder) {
    const draftId = editingDraft === 'new' ? undefined : editingDraft?.id
    try {
      setOutgoing(saveOutgoingEmail(outgoing, fields, folder, draftId))
    } catch {
      return false
    }

    setActiveFolder(folder)
    updateSearch('')
    return true
  }

  return (
    <div className={styles.page}>
      <MailboxSidebar
        activeFolder={activeFolder}
        unreadCount={unreadEmailIds.length}
        onSelectFolder={selectFolder}
        onCompose={() => setEditingDraft('new')}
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
        {selectedEmail ? (
          <EmailReader
            email={selectedEmail}
            onClose={() => closeEmail(selectedEmail.id)}
            onMarkUnread={
              activeFolder === 'inbox'
                ? () => markEmailUnread(selectedEmail.id)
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
            onOpen={openEmail}
          />
        )}
      </main>
      {editingDraft && (
        <ComposeDialog
          draft={editingDraft === 'new' ? undefined : editingDraft}
          onSubmit={submitEmail}
          onClose={() => setEditingDraft(null)}
        />
      )}
    </div>
  )
}
