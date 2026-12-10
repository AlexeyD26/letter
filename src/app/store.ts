import { configureStore } from '@reduxjs/toolkit'
import {
  loadUnreadEmailIds,
  syncUnreadIds,
  unreadEmailStorageKey,
  unreadEmailsReducer,
} from '@/entities/mailbox'

export const store = configureStore({
  reducer: { unreadEmails: unreadEmailsReducer },
  preloadedState: { unreadEmails: { ids: loadUnreadEmailIds() } },
  devTools: import.meta.env.DEV,
})

window.addEventListener('storage', (event) => {
  if (
    event.storageArea === localStorage &&
    (event.key === unreadEmailStorageKey || event.key === null)
  ) {
    store.dispatch(syncUnreadIds())
  }
})
