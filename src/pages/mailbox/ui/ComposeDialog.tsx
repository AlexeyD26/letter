import { useEffect, useRef, useState, type FormEvent } from 'react'
import type {
  ComposeFields,
  OutgoingEmail,
  OutgoingFolder,
} from '../model/outgoingEmails'
import styles from './ComposeDialog.module.scss'

type ComposeDialogProps = {
  draft?: OutgoingEmail
  onSubmit: (fields: ComposeFields, folder: OutgoingFolder) => boolean
  onClose: () => void
}

export function ComposeDialog({
  draft,
  onSubmit,
  onClose,
}: ComposeDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [recipient, setRecipient] = useState(draft?.recipient ?? '')
  const [subject, setSubject] = useState(draft?.subject ?? '')
  const [body, setBody] = useState(draft?.body ?? '')
  const [error, setError] = useState('')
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

  function submitEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const submitter = (event.nativeEvent as SubmitEvent).submitter
    const folder =
      submitter?.getAttribute('value') === 'sent' ? 'sent' : 'drafts'
    const fields = {
      recipient: recipient.trim(),
      subject: subject.trim(),
      body,
    }

    if (folder === 'sent' && (!fields.subject || !fields.body.trim())) {
      setError('Заполни тему и текст письма.')
      return
    }

    if (isEmpty) {
      return
    }

    if (onSubmit(fields, folder)) {
      dialogRef.current?.close()
    } else {
      setError('Не удалось сохранить письмо в браузере.')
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
      <form className={styles.form} onSubmit={submitEmail}>
        <h2 className={styles.title} id="compose-title">
          {draft ? 'Редактировать черновик' : 'Новое письмо'}
        </h2>
        <p className={styles.hint}>
          Демоотправка сохранит письмо в «Отправленных» в этом браузере.
        </p>
        <label className={styles.field}>
          Кому
          <input
            type="email"
            required
            value={recipient}
            onChange={(event) => setRecipient(event.target.value)}
          />
        </label>
        <label className={styles.field}>
          Тема
          <input
            type="text"
            required
            value={subject}
            onChange={(event) => setSubject(event.target.value)}
          />
        </label>
        <label className={styles.field}>
          Сообщение
          <textarea
            rows={5}
            required
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
        </label>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <div className={styles.actions}>
          <button className={styles.cancel} type="button" onClick={closeDialog}>
            Отмена
          </button>
          <button
            className={styles.save}
            type="submit"
            value="drafts"
            formNoValidate
            disabled={isEmpty}
          >
            Сохранить черновик
          </button>
          <button className={styles.send} type="submit" value="sent">
            Отправить
          </button>
        </div>
      </form>
    </dialog>
  )
}
