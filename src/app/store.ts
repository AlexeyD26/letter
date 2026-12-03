import { configureStore } from '@reduxjs/toolkit'
import {
  loadUnreadEmailIds,
  saveUnreadEmailIds,
  unreadEmailsReducer,
} from '@/entities/mailbox'

export const store = configureStore({
  reducer: { unreadEmails: unreadEmailsReducer },
  preloadedState: { unreadEmails: { ids: loadUnreadEmailIds() } },
  devTools: import.meta.env.DEV,
})

let savedIds = store.getState().unreadEmails.ids

store.subscribe(() => {
  const { ids } = store.getState().unreadEmails

  if (ids !== savedIds) {
    saveUnreadEmailIds(ids)
    savedIds = ids
  }
})
