import type { MailFolder } from './mailFolders'

export type DemoEmail = {
  id: number
  folder: MailFolder
  sender: string
  recipient: string
  subject: string
  body: string
  date: string
  unread: boolean
}

export const demoEmails: DemoEmail[] = [
  {
    id: 1,
    folder: 'inbox',
    recipient: 'Вы',
    sender: 'Анна Волкова',
    subject: 'Макет главной страницы',
    body: 'Привет! Посмотри, пожалуйста, второй вариант шапки.\n\nПеренесла поиск направо, чтобы название папки было лучше видно на узком экране. Напиши, какой вариант тебе больше нравится.',
    date: '2026-11-17',
    unread: true,
  },
  {
    id: 2,
    folder: 'inbox',
    recipient: 'Вы',
    sender: 'Михаил Орлов',
    subject: 'Созвон в четверг',
    body: 'Давай в 15:00? Я освобожусь после пары.\n\nХочу обсудить, что успеваем сделать до конца недели. Если время неудобное, могу и после пяти.',
    date: '2026-11-16',
    unread: true,
  },
  {
    id: 3,
    folder: 'inbox',
    recipient: 'Вы',
    sender: 'Городская библиотека',
    subject: 'Книга ждёт вас',
    body: 'Заказ можно забрать на стойке выдачи до конца недели.\n\nВозьмите с собой читательский билет. В субботу библиотека работает до 18:00.',
    date: '2026-11-14',
    unread: false,
  },
  {
    id: 4,
    folder: 'inbox',
    recipient: 'Вы',
    sender: 'Даша Смирнова',
    subject: 'Фотографии с прогулки',
    body: 'Разобрала фотографии. Больше всего понравились кадры у реки.\n\nДавай выберем несколько для печати. Я бы взяла фото с мостом и то, где мы все вместе.',
    date: '2026-11-12',
    unread: false,
  },
  {
    id: 5,
    folder: 'sent',
    sender: 'Вы',
    recipient: 'Анна Волкова',
    subject: 'Ответ по макету',
    body: 'Привет! Второй вариант подходит. Давай оставим поиск в шапке.',
    date: '2026-11-18',
    unread: false,
  },
  {
    id: 6,
    folder: 'sent',
    sender: 'Вы',
    recipient: 'Михаил Орлов',
    subject: 'План на пятницу',
    body: 'Предлагаю проверить мобильную вёрстку и собрать замечания перед созвоном.',
    date: '2026-11-17',
    unread: false,
  },
]
