# Portfolio — Danila Vaganov

Персональный сайт‑портфолио на Next.js с анимациями, темной/светлой темой и выделенными секциями: Hero, About, Skills, Projects, Experience, Contact.

## Возможности

- Секции портфолио с плавной навигацией и прогресс‑баром скролла
- Темная/светлая тема (zustand + persist)
- Анимации на Framer Motion
- Данные вынесены в `entities` и конфиг
- Контактная форма с серверным экшеном

## Стек

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion
- React Query
- Zustand

## Структура

- `src/app` — маршруты, layout, глобальные стили
- `src/widgets` — секции страницы
- `src/features` — функциональные блоки (форма, переключатель темы и т.д.)
- `src/entities` — данные и типы
- `src/shared` — UI, providers, store, utils, config

## Быстрый старт

```bash
npm install
npm run dev
```

Открой `http://localhost:3000`.

## Как редактировать контент

- Основной конфиг сайта: `src/shared/config/site.ts`
- Профиль: `src/entities/profile/data.ts`
- Проекты: `src/entities/project/data.ts`
- Навыки: `src/entities/skill/data.ts`
- Опыт: `src/entities/experience/data.ts`
- Контактная форма: `src/app/actions/contact.ts`

## Медиа и ассеты

- Изображения и иконки: `public/`
- Резюме: `public/resume.pdf`

## Скрипты

```bash
npm run dev      # локальная разработка
npm run build    # сборка
npm run start    # запуск production
npm run lint     # линтер
```
