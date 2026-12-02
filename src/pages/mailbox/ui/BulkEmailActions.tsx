import { useEffect, useRef } from 'react'
import styles from './BulkEmailActions.module.scss'

type BulkEmailActionsProps = {
  selectedCount: number
  allSelected: boolean
  announcement: string
  onToggleAll: () => void
  onApply: (unread: boolean) => void
}

export function BulkEmailActions({
  selectedCount,
  allSelected,
  announcement,
  onToggleAll,
  onApply,
}: BulkEmailActionsProps) {
  const checkbox = useRef<HTMLInputElement>(null)
  const someSelected = selectedCount > 0

  useEffect(() => {
    if (checkbox.current) {
      checkbox.current.indeterminate = someSelected && !allSelected
    }
  }, [someSelected, allSelected])

  function apply(unread: boolean) {
    onApply(unread)
    checkbox.current?.focus()
  }

  return (
    <div className={styles.actions}>
      <label className={styles.selectAll}>
        <input
          ref={checkbox}
          type="checkbox"
          checked={allSelected}
          onChange={onToggleAll}
        />
        Выбрать все
      </label>
      <span className={styles.status} role="status">
        {someSelected
          ? 'Выбрано ' + selectedCount.toLocaleString('ru-RU')
          : announcement}
      </span>
      {someSelected && (
        <div className={styles.buttons}>
          <button type="button" onClick={() => apply(false)}>
            Отметить прочитанными
          </button>
          <button type="button" onClick={() => apply(true)}>
            Отметить непрочитанными
          </button>
        </div>
      )}
    </div>
  )
}
