export { demoEmails, type DemoEmail } from './model/demoEmails'
export { createLargeInbox } from './model/largeInbox'
export { folderTitles, type MailFolder } from './model/mailFolders'
export { loadUnreadEmailIds, saveUnreadEmailIds } from './model/unreadEmails'
export {
  readStatusChanged,
  selectRegularUnreadCount,
  selectTotalUnreadCount,
  selectUnreadEmailIds,
  unreadEmailsReducer,
} from './model/unreadEmailsSlice'
