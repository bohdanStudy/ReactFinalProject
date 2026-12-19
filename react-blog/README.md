# Блог

## Рівень: B

## Запуск: Після завантаження ціього репозиторію встановіть залежності командою 'npm install', після чого запустіть dev-сервер командою 'npm run dev' та відкрийте в баузері [http://localhost:5173/](http://localhost:5173/)

## Vercel: [link](https://react-blog-mu.vercel.app/)

## Дерево компонентів

```mermaid
flowchart TD
  Ctx[("SavedContext: saved posts")]
  Disp[("SavedDispatchContext: dispatch")]
  Ctx -- saved --> Layout
  Ctx -- saved --> SavedPage
  Ctx -- saved --> SavePostButton
  SavePostButton -- "dispatch post_saved / post_unsaved" --> Disp
  SavedPage -- "dispatch post_unsaved" --> Disp
  Disp -.-> Ctx
  HomePage -.->|"GET /posts"| API[("DummyJSON API")]
  PostPage -.->|"GET /posts/:id"| API
  PostAuthor -.->|"GET /users/:id"| API
  Comments -.->|"GET /posts/:id/comments"| API
  CommentForm -.->|"POST /comments/add"| API
```

## Підсумок за рівнями

## Використання AI

Ші було використано для організації роботи, пояснення помилок, пояснення матеріалу необхідного для написання проекту
