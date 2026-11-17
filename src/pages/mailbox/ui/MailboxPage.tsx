import styles from './MailboxPage.module.scss'

export function MailboxPage() {
  return (
    <div className={styles.page}>
      <aside className={styles.sidebar}>
        <div className={styles.logo}>Letter</div>
        <button className={styles.composeButton} type="button" disabled>
          Написать
        </button>
        <nav aria-label="Почтовые папки">
          <ul className={styles.folders}>
            <li>
              <span
                className={`${styles.folder} ${styles.activeFolder}`}
                aria-current="page"
              >
                Входящие
              </span>
            </li>
            <li>
              <button className={styles.folder} type="button" disabled>
                Отправленные
              </button>
            </li>
            <li>
              <button className={styles.folder} type="button" disabled>
                Черновики
              </button>
            </li>
          </ul>
        </nav>
      </aside>
      <main className={styles.mailbox}>
        <header className={styles.header}>
          <h1 className={styles.title}>Входящие</h1>
        </header>
      </main>
    </div>
  )
}
