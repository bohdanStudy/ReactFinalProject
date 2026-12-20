# Блог

Односторінковий застосунок на React: читання дописів, коментарі, форма нового коментаря та список збережених дописів. Дані беруться з публічного API DummyJSON.

## Рівень

B

## Демо

[react-blog-mu.vercel.app](https://react-blog-mu.vercel.app/)

## Запуск

```bash
npm install
npm run dev
npm run lint
npm run format:check
npm run build
```

## Дерево компонентів

```mermaid
flowchart TD
App --> RouterProvider
RouterProvider --> Layout
Layout --> Outlet
Outlet --> HomePage
Outlet --> PostPage
Outlet --> SavedPage
Outlet --> NotFoundPage
HomePage --> PostList
PostList --> PostCard["PostCard × N"]
PostCard --> SavePostButton
PostPage --> SavePostButton
PostPage --> PostAuthor
PostPage --> Comments
Comments --> CommentForm
PostPage -.->|"404"| NotFoundPage
```

## Потік даних

```mermaid
flowchart TD
  Store[("savedStore (Zustand): saved, savePost, unsavePost")]
  Store -- "saved.length" --> Layout
  Store -- saved --> SavedPage
  Store -- "isSaved" --> SavePostButton
  SavePostButton -- "savePost / unsavePost" --> Store
  SavedPage -- unsavePost --> Store

  Query[("HomePage state: searchQuery")]
  Query -- value --> SearchInput["search input"]
  SearchInput -- "onChange: setSearchQuery" --> Query
  HomePage -- "filteredPosts" --> PostList

  Added[("Comments state: added")]
  Comments -- "postId, onAdded" --> CommentForm
  CommentForm -- "onAdded(comment)" --> Comments
  Comments -- "setAdded" --> Added
  Added -- "[...data.comments, ...added]" --> Comments

  HomePage -.->|"GET /posts"| API[("DummyJSON API")]
  PostPage -.->|"GET /posts/:id"| API
  PostAuthor -.->|"GET /users/:id"| API
  Comments -.->|"GET /posts/:id/comments"| API
  CommentForm -.->|"POST /comments/add"| API
```

## Доступність

Перевірка axe DevTools на маршрутах `/`, `/posts/1`, `/saved`, `/qwerty` пройшла успішно, кількість помилок: 0. Основний сценарій (відкрити допис, зберегти, додати коментар) проходить лише клавіатурою.

## Підсумок за рівнями

- **E:** компоненти й пропси, `useState`/`useEffect`, список із `key`, керована форма, керована форма пошуку ESLint і Prettier, Vercel.
- **D:** React Router (`/posts/:id`, 404), `vercel.json`, модуль API, стани завантаження, помилки й порожнього результату, скасування запитів через `AbortController`.
- **C:** власний хук `useRequest`, спільний стан збережених дописів, форма коментаря на React Hook Form + Zod з `POST`, перевірка axe.
- **B:** спільний стан у Zustand; патерн Container/Presentational (`PostPage` + `PostView`).

## Патерн: Container/Presentational

`PostPage` відповідає за дані (запит, завантаження, помилки, 404), `PostView` лише малює допис з пропсів і не має хуків. Автор, коментарі й кнопка «Save» передаються у нього готовими елементами. Перевага: розмітку можна змінювати й показувати окремо від мережі, а логіку запитів міняти, не чіпаючи розмітки.

## Використання AI

Ші було використано для організації роботи, пояснення помилок, пояснення матеріалу необхідного для написання проекту та написання фрагментів коду, модель: Claude Sonet 5.5
