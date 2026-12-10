export { demoEmails, type DemoEmail } from './model/demoEmails'
export { createLargeInbox } from './model/largeInbox'
export { folderTitles, type MailFolder } from './model/mailFolders'
export { loadUnreadEmailIds, unreadEmailStorageKey } from './model/unreadEmails'
export {
  syncUnreadIds,
  updateReadStatus,
  type UnreadDispatch,
  selectRegularUnreadCount,
  selectTotalUnreadCount,
  selectUnreadEmailIds,
  unreadEmailsReducer,
} from './model/unreadEmailsSlice'
