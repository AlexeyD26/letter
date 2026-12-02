import { useState } from 'react'
import type { DemoEmail } from '../model/demoEmails'
import { folderTitles, type MailFolder } from '../model/mailFolders'
import { BulkEmailActions } from './BulkEmailActions'
import { EmailList } from './EmailList'
import { VirtualEmailList } from './VirtualEmailList'

type MailboxListProps = {
  activeFolder: MailFolder
  emails: DemoEmail[]
  emptyMessage: string
  unreadEmailIds: ReadonlySet<number>
  focusEmailId: number | null
  searchQuery: string
  largeDemo: boolean
  onSetUnread: (ids: Iterable<number>, unread: boolean) => void
  getInitialOffset: () => number
  onScrollOffset: (offset: number) => void
}

export function MailboxList({
  activeFolder,
  emails,
  emptyMessage,
  unreadEmailIds,
  focusEmailId,
  searchQuery,
  largeDemo,
  onSetUnread,
  getInitialOffset,
  onScrollOffset,
}: MailboxListProps) {
  const [selectedIds, setSelectedIds] = useState(() => new Set<number>())
  const [announcement, setAnnouncement] = useState('')
  const isInbox = activeFolder === 'inbox'
  const allSelected = selectedIds.size === emails.length

  function toggleEmail(id: number) {
    setAnnouncement('')
    setSelectedIds((current) => {
      const next = new Set(current)
      if (!next.delete(id)) next.add(id)
      return next
    })
  }

  function toggleAll() {
    setAnnouncement('')
    setSelectedIds(new Set(allSelected ? [] : emails.map((email) => email.id)))
  }

  function applyReadStatus(unread: boolean) {
    onSetUnread(selectedIds, unread)
    setAnnouncement(
      (unread ? 'Отмечено непрочитанными: ' : 'Отмечено прочитанными: ') +
        selectedIds.size.toLocaleString('ru-RU'),
    )
    setSelectedIds(new Set())
  }

  const listProps = {
    emails,
    unreadEmailIds,
    focusEmailId,
    selection: isInbox
      ? { ids: selectedIds, onToggle: toggleEmail }
      : undefined,
    searchQuery,
  }

  return (
    <>
      {isInbox && emails.length > 0 && (
        <BulkEmailActions
          selectedCount={selectedIds.size}
          allSelected={allSelected}
          announcement={announcement}
          onToggleAll={toggleAll}
          onApply={applyReadStatus}
        />
      )}
      {isInbox && largeDemo && emails.length > 0 ? (
        <VirtualEmailList
          {...listProps}
          getInitialOffset={getInitialOffset}
          onScrollOffset={onScrollOffset}
        />
      ) : (
        <EmailList
          {...listProps}
          folderTitle={folderTitles[activeFolder]}
          emptyMessage={emptyMessage}
          largeDemo={largeDemo}
        />
      )}
    </>
  )
}
