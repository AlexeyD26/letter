import {
  useLocation,
  useNavigate,
  useParams,
  useSearchParams,
} from 'react-router'
import { folderTitles, type MailFolder } from '@/entities/mailbox'

export function mailboxPath(
  folder: MailFolder,
  itemId?: number | 'new',
  query = '',
  largeDemo = false,
) {
  const path = itemId === undefined ? '/' + folder : '/' + folder + '/' + itemId
  const params = new URLSearchParams()
  if (query) params.set('q', query)
  if (largeDemo) params.set('demo', 'large')
  return params.size ? path + '?' + params : path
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
  const largeDemo = params.get('demo') === 'large'
  const listPath = mailboxPath(activeFolder, undefined, searchQuery, largeDemo)

  function updateSearch(query: string) {
    navigate(mailboxPath(activeFolder, undefined, query, largeDemo), {
      replace: true,
    })
  }

  function toggleLargeDemo() {
    navigate(mailboxPath(activeFolder, undefined, searchQuery, !largeDemo))
  }

  function startCompose() {
    navigate(mailboxPath(activeFolder, 'new', searchQuery, largeDemo), {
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
      navigate(mailboxPath(folder, undefined, '', largeDemo), { replace: true })
    }
  }

  return {
    activeFolder,
    validFolder,
    itemId,
    searchQuery,
    largeDemo,
    toggleLargeDemo,
    listPath,
    updateSearch,
    startCompose,
    closeItem,
    finishCompose,
  }
}
