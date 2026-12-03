import { demoEmails, type DemoEmail } from './demoEmails'

export const largeInboxSize = 10_000

const firstExtraId = 10_000
const inbox = demoEmails.filter((email) => email.folder === 'inbox')
const extraCount = largeInboxSize - inbox.length
const examples = [
  [
    'Команда Letter',
    'Обновление макета',
    'Привет! Новый макет готов к просмотру.',
  ],
  [
    'Городская библиотека',
    'Подборка книг',
    'Собрали книги, которые могут вам понравиться.',
  ],
  [
    'Учебная группа',
    'Следующая встреча',
    'Давайте обсудим задачи на следующей встрече.',
  ],
] as const

export function createLargeInbox(): DemoEmail[] {
  return [
    ...inbox,
    ...Array.from({ length: extraCount }, (_, index): DemoEmail => {
      const [sender, subject, body] = examples[index % examples.length]

      return {
        id: firstExtraId + index,
        folder: 'inbox',
        sender,
        recipient: 'Вы',
        subject: subject + ' #' + (index + inbox.length + 1),
        body,
        date: '2026-11-11',
        unread: false,
      }
    }),
  ]
}

export function isExtraInboxId(id: number) {
  return (
    Number.isInteger(id) && id >= firstExtraId && id < firstExtraId + extraCount
  )
}
