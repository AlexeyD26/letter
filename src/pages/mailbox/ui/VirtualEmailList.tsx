import { useVirtualizer } from '@tanstack/react-virtual'
import { useCallback, useRef } from 'react'
import type { DemoEmail } from '@/entities/mailbox'
import styles from './EmailList.module.scss'
import { EmailRow, type EmailSelection } from './EmailRow'

type VirtualEmailListProps = {
  emails: DemoEmail[]
  unreadEmailIds: ReadonlySet<number>
  focusEmailId: number | null
  restoreFocus: (link: HTMLAnchorElement | null) => void
  selection?: EmailSelection
  searchQuery: string
  getInitialOffset: () => number
  onScrollOffset: (offset: number) => void
}

export function VirtualEmailList({
  emails,
  unreadEmailIds,
  focusEmailId,
  restoreFocus,
  selection,
  searchQuery,
  getInitialOffset,
  onScrollOffset,
}: VirtualEmailListProps) {
  const viewport = useRef<HTMLDivElement>(null)
  const getItemKey = useCallback((index: number) => emails[index].id, [emails])
  const virtualizer = useVirtualizer({
    count: emails.length,
    getScrollElement: () => viewport.current,
    estimateSize: () => 96,
    getItemKey,
    initialOffset: getInitialOffset,
    overscan: 6,
    useFlushSync: false,
  })

  return (
    <div
      className={styles.virtualViewport}
      ref={viewport}
      role="region"
      aria-label="Список входящих писем"
      tabIndex={0}
      onScroll={(event) => onScrollOffset(event.currentTarget.scrollTop)}
    >
      <ul
        className={styles.virtualList}
        aria-label="Входящие"
        style={{ height: virtualizer.getTotalSize() }}
      >
        {virtualizer.getVirtualItems().map((item) => {
          const email = emails[item.index]

          return (
            <li
              key={email.id}
              aria-posinset={item.index + 1}
              aria-setsize={emails.length}
              className={styles.virtualRow}
              style={{
                height: item.size,
                transform: 'translateY(' + item.start + 'px)',
              }}
            >
              <EmailRow
                email={email}
                isUnread={unreadEmailIds.has(email.id)}
                selection={selection}
                searchQuery={searchQuery}
                largeDemo
                linkRef={focusEmailId === email.id ? restoreFocus : undefined}
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
