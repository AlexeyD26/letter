# Letter

Учебный почтовый клиент на React и TypeScript. Во «Входящих» можно открыть демописьмо и вернуться к списку. Переключение папок и поиск пока недоступны.

## Запуск

```sh
npm install
npm run dev
```

## Проверки

```sh
npm run lint
npm run format:check
npm run build
```

Для форматирования файлов: `npm run format`.

## Структура

```text
src/
  app/              Точка сборки приложения и глобальные стили
  pages/mailbox/    Страница почты
  widgets/          Крупные блоки интерфейса
  features/         Действия пользователя
  entities/         Письма, папки и другие сущности
  shared/
    api/            Общая настройка запросов
    lib/            Общие утилиты
    ui/             Общие компоненты интерфейса
    styles/         Общие переменные стилей
  main.tsx          Точка входа
```

Структура следует FSD: модули могут импортировать нижние слои в порядке `app → pages → widgets → features → entities → shared`. Слайсы одного слоя не импортируют друг друга.

Внешние импорты слайса идут через его `index.ts`. Алиас `@` указывает на `src`.

Иконки подключены из `lucide-react`. Стили написаны на SCSS с CSS Modules. Общие цвета и отступы находятся в `src/shared/styles/_variables.scss`.

Папки `widgets`, `features`, `entities` и сегменты `shared/api`, `shared/lib`, `shared/ui` пока содержат только `.gitkeep`. Модули появятся по мере реализации функций.
