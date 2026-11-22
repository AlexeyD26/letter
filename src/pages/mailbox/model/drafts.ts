export type DraftFields = {
  recipient: string
  subject: string
  body: string
}

export type Draft = DraftFields & {
  id: number
  date: string
}

const storageKey = 'letter.drafts'

function isDraft(value: unknown): value is Draft {
  if (typeof value !== 'object' || value === null) {
    return false
  }

  const draft = value as Partial<Draft>
  return (
    Number.isSafeInteger(draft.id) &&
    typeof draft.recipient === 'string' &&
    typeof draft.subject === 'string' &&
    typeof draft.body === 'string' &&
    typeof draft.date === 'string' &&
    Number.isFinite(Date.parse(draft.date))
  )
}

export function loadDrafts(): Draft[] {
  try {
    const raw = localStorage.getItem(storageKey)
    const saved: unknown = raw ? JSON.parse(raw) : []
    return Array.isArray(saved) ? saved.filter(isDraft) : []
  } catch {
    return []
  }
}

export function saveDraft(drafts: Draft[], fields: DraftFields, id?: number) {
  const draft = {
    ...fields,
    id:
      id ??
      drafts.reduce((next, item) => Math.max(next, item.id + 1), Date.now()),
    date: new Date().toISOString(),
  }
  const updated = [draft, ...drafts.filter((item) => item.id !== draft.id)]
  localStorage.setItem(storageKey, JSON.stringify(updated))
  return updated
}
