import { useVirtualizer } from '@tanstack/react-virtual'
import { useRef } from 'react'
import type { DemoEmail } from '../model/demoEmails'
import styles from './EmailList.module.scss'
import { EmailRow } from './EmailRow'

type VirtualEmailListProps = {
  emails: DemoEmail[]
  unreadEmailIds: number[]
  focusEmailId: number | null
  searchQuery: string
  getInitialOffset: () => number
  onScrollOffset: (offset: number) => void
}

export function VirtualEmailList({
  emails,
  unreadEmailIds,
  focusEmailId,
  searchQuery,
  getInitialOffset,
  onScrollOffset,
}: VirtualEmailListProps) {
  const viewport = useRef<HTMLDivElement>(null)
  const virtualizer = useVirtualizer({
    count: emails.length,
    getScrollElement: () => viewport.current,
    estimateSize: () => 96,
    getItemKey: (index) => emails[index].id,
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
                isUnread={unreadEmailIds.includes(email.id)}
                searchQuery={searchQuery}
                largeDemo
                linkRef={
                  focusEmailId === email.id
                    ? (link) => link?.focus({ preventScroll: true })
                    : undefined
                }
              />
            </li>
          )
        })}
      </ul>
    </div>
  )
}
