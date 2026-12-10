import {
  createSelector,
  createSlice,
  type PayloadAction,
  type ThunkAction,
  type ThunkDispatch,
  type UnknownAction,
} from '@reduxjs/toolkit'
import { withStorageLock } from '@/shared/lib/withStorageLock'
import { isExtraInboxId } from './largeInbox'
import {
  loadUnreadEmailIds,
  saveUnreadEmailIds,
  unreadEmailStorageKey,
} from './unreadEmails'

type UnreadEmailsState = {
  ids: number[]
}

type UnreadRootState = { unreadEmails: UnreadEmailsState }
type ReadStatusChange = { ids: number[]; unread: boolean }
export type UnreadDispatch = ThunkDispatch<
  UnreadRootState,
  unknown,
  UnknownAction
>

const initialState: UnreadEmailsState = { ids: [] }

const unreadEmailsSlice = createSlice({
  name: 'unreadEmails',
  initialState,
  reducers: {
    unreadIdsSynced(state, { payload }: PayloadAction<number[]>) {
      if (
        payload.length !== state.ids.length ||
        payload.some((id, index) => id !== state.ids[index])
      ) {
        state.ids = payload
      }
    },
    readStatusChanged(state, { payload }: PayloadAction<ReadStatusChange>) {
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
const { readStatusChanged, unreadIdsSynced } = unreadEmailsSlice.actions

export function syncUnreadIds() {
  return unreadIdsSynced(loadUnreadEmailIds())
}

export function updateReadStatus(
  change: ReadStatusChange,
): ThunkAction<void, UnreadRootState, unknown, UnknownAction> {
  return (dispatch, getState) => {
    const action = readStatusChanged(change)

    void withStorageLock(unreadEmailStorageKey, () => {
      dispatch(unreadIdsSynced(loadUnreadEmailIds(getState().unreadEmails.ids)))
      const before = getState().unreadEmails.ids
      dispatch(action)
      const after = getState().unreadEmails.ids

      if (after !== before) saveUnreadEmailIds(after)
    }).catch(() => {
      dispatch(action)
    })
  }
}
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
