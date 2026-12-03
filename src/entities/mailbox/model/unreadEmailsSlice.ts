import {
  createSelector,
  createSlice,
  type PayloadAction,
} from '@reduxjs/toolkit'
import { isExtraInboxId } from './largeInbox'

type UnreadEmailsState = {
  ids: number[]
}

const initialState: UnreadEmailsState = { ids: [] }

const unreadEmailsSlice = createSlice({
  name: 'unreadEmails',
  initialState,
  reducers: {
    readStatusChanged(
      state,
      { payload }: PayloadAction<{ ids: number[]; unread: boolean }>,
    ) {
      const next = new Set(state.ids)

      for (const id of payload.ids) {
        if (payload.unread) {
          next.add(id)
        } else {
          next.delete(id)
        }
      }

      if (next.size !== state.ids.length) {
        state.ids = [...next]
      }
    },
  },
  selectors: {
    selectUnreadIds: (state) => state.ids,
    selectTotalUnreadCount: (state) => state.ids.length,
  },
})

export const unreadEmailsReducer = unreadEmailsSlice.reducer
export const { readStatusChanged } = unreadEmailsSlice.actions
export const { selectTotalUnreadCount } = unreadEmailsSlice.selectors

const { selectUnreadIds } = unreadEmailsSlice.selectors

export const selectUnreadEmailIds = createSelector(
  [selectUnreadIds],
  (ids): ReadonlySet<number> => new Set(ids),
)

export const selectRegularUnreadCount = createSelector(
  [selectUnreadIds],
  (ids) => ids.filter((id) => !isExtraInboxId(id)).length,
)
