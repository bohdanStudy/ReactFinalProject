# Блог

## Рівень: B

## Запуск: Після завантаження ціього репозиторію встановіть залежності командою 'npm install', після чого запустіть dev-сервер командою 'npm run dev' та відкрийте в баузері [http://localhost:5173/](http://localhost:5173/)

## Vercel: [link](https://react-blog-mu.vercel.app/)

## Дерево компонентів

```mermaid
flowchart TD
  App --> RouterProvider
  RouterProvider --> Layout
  Layout --> Outlet
  Outlet --> HomePage
  Outlet --> PostPage
  Outlet --> NotFoundPage
  HomePage --> PostList
  PostList --> PostCard["PostCard × N"]
  PostPage -.->|"помилка 404"| NotFoundPage
```

## Підсумок за рівнями

## Використання AI

Ші було використано для організації роботи, пояснення помилок, пояснення матеріалу необхідного для написання проекту
