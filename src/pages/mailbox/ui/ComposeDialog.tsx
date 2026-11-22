import { useEffect, useRef, useState, type FormEvent } from 'react'
import type { Draft, DraftFields } from '../model/drafts'
import styles from './ComposeDialog.module.scss'

type ComposeDialogProps = {
  draft?: Draft
  onSave: (fields: DraftFields) => boolean
  onClose: () => void
}

export function ComposeDialog({ draft, onSave, onClose }: ComposeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [recipient, setRecipient] = useState(draft?.recipient ?? '')
  const [subject, setSubject] = useState(draft?.subject ?? '')
  const [body, setBody] = useState(draft?.body ?? '')
  const [saveError, setSaveError] = useState(false)
  const isEmpty = !recipient.trim() && !subject.trim() && !body.trim()

  useEffect(() => {
    const dialog = dialogRef.current
    dialog?.showModal()
    return () => dialog?.close()
  }, [])

  function closeDialog() {
    dialogRef.current?.close()
    onClose()
  }

  function submitDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (isEmpty) {
      return
    }

    if (
      onSave({ recipient: recipient.trim(), subject: subject.trim(), body })
    ) {
      closeDialog()
    } else {
      setSaveError(true)
    }
  }

  return (
    <dialog
      className={styles.dialog}
      ref={dialogRef}
      aria-labelledby="compose-title"
      onCancel={(event) => {
        event.preventDefault()
        closeDialog()
      }}
    >
      <form className={styles.form} onSubmit={submitDraft}>
        <h2 className={styles.title} id="compose-title">
          {draft ? 'Редактировать черновик' : 'Новое письмо'}
        </h2>
        <label className={styles.field}>
          Кому
          <input
            type="text"
            inputMode="email"
            value={recipient}
            onChange={(event) => setRecipient(event.target.value)}
          />
        </label>
        <label className={styles.field}>
          Тема
          <input
            type="text"
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          />
        </label>
        <label className={styles.field}>
          Сообщение
          <textarea
            rows={5}
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
        </label>
        {saveError && (
          <p className={styles.error} role="alert">
            Не удалось сохранить черновик в браузере.
          </p>
        )}
        <div className={styles.actions}>
          <button className={styles.cancel} type="button" onClick={closeDialog}>
            Отмена
          </button>
          <button className={styles.save} type="submit" disabled={isEmpty}>
            Сохранить черновик
          </button>
        </div>
      </form>
    </dialog>
  )
}
