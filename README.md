# Todo App

Минималистичное ToDo-приложение на **React + TypeScript + Vite**, стилизованное с помощью **Tailwind CSS**, с тестами через **Vitest**.

---

## Функционал

* Добавление новых задач
* Отметка задач как выполненных/невыполненных
* Очистка выполненных задач
* Фильтрация задач по вкладкам: все, активные, выполненные
* Показ количества оставшихся задач
* Адаптивный и тёплый дизайн с Tailwind CSS

---

## Стек технологий

* [React](https://reactjs.org/)
* [TypeScript](https://www.typescriptlang.org/)
* [Vite](https://vitejs.dev/)
* [Tailwind CSS](https://tailwindcss.com/)
* [Vitest](https://vitest.dev/)
* [React Testing Library](https://testing-library.com/docs/react-testing-library/intro)

---

## Установка

1. Клонируем репозиторий:

```bash
git clone <URL_репозитория>
cd <папка_проекта>
```

2. Устанавливаем зависимости:

```bash
npm install
```

3. Запускаем проект:

```bash
npm run dev/start
```

Откроется локальный сервер (по умолчанию: `http://localhost:5173`).

---

## Тестирование

Запустить тесты можно командой:

```bash
npm run test
```

Минимальные тесты покрывают:

* Добавление новой задачи
* Отметку задачи как выполненной
* Очистку выполненных задач

---

## Структура проекта

```
my-project/
├─ src/
│  ├─ App.tsx
│  ├─ main.tsx
│  ├─ index.css
│  └─ setupTests.ts
├─ vitest.config.ts
├─ tsconfig.json
├─ package.json
├─ .gitignore
└─ README.md
```

---

## Настройка Tailwind

* Tailwind подключён через плагин `@tailwindcss/vite`
* Основной CSS-файл `src/index.css` содержит:

```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```

* Все стили используют **тёплую цветовую палитру**, кнопки и текст выделены тёплым цветом (амбер), фон — белый.
