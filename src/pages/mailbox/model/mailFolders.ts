export const folderTitles = {
  inbox: 'Входящие',
  sent: 'Отправленные',
  drafts: 'Черновики',
}

export type MailFolder = keyof typeof folderTitles
