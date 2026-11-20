const dateFormatter = new Intl.DateTimeFormat('ru-RU', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
})

export function formatEmailDate(date: string) {
  return dateFormatter.format(new Date(date))
}
