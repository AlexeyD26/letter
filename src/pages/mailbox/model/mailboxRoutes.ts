import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router'
import { folderTitles, type MailFolder } from './mailFolders'

export function mailboxPath(
  folder: MailFolder,
  itemId?: number | 'new',
  query = '',
) {
  const path = itemId === undefined ? '/' + folder : '/' + folder + '/' + itemId
  return query ? path + '?' + new URLSearchParams({ q: query }) : path
}

export function useMailboxRoute() {
  const { folder, itemId } = useParams()
  const [params] = useSearchParams()
  const location = useLocation()
  const navigate = useNavigate()
  const historyState = location.state as {
    fromMailbox?: boolean
    fromList?: boolean
  } | null

  const validFolder =
    folder !== undefined && Object.hasOwn(folderTitles, folder)
  const activeFolder = validFolder ? (folder as MailFolder) : 'inbox'
  const searchQuery = params.get('q') ?? ''
  const listPath = mailboxPath(activeFolder, undefined, searchQuery)

  function updateSearch(query: string) {
    navigate(mailboxPath(activeFolder, undefined, query), { replace: true })
  }

  function startCompose() {
    navigate(mailboxPath(activeFolder, 'new', searchQuery), {
      state: { fromMailbox: true, fromList: !itemId },
    })
  }

  function closeItem() {
    if (historyState?.fromMailbox) {
      navigate(-1)
    } else {
      navigate(listPath, { replace: true })
    }
  }

  function finishCompose(folder: MailFolder) {
    if (folder === activeFolder && !searchQuery && historyState?.fromList) {
      navigate(-1)
    } else {
      navigate(mailboxPath(folder), { replace: true })
    }
  }

  return {
    activeFolder,
    validFolder,
    itemId,
    searchQuery,
    listPath,
    updateSearch,
    startCompose,
    closeItem,
    finishCompose,
  }
}
