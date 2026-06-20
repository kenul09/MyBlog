<<<<<<< HEAD
# My Blog App

A Next.js (App Router) blog application performing CRUD operations against a real API.

API base URL: `https://blog-api-t6u0.onrender.com/posts`

## Pages

- `/` — Home page (SSR), lists all posts with a "View more" button and "Create Post" button.
- `/create` — Form to create a new post (POST request).
- `/posts/[id]` — Post detail page (SSR), shows title/body, Edit and Delete buttons.
- `/posts/[id]/edit` — Form to edit an existing post (fetches data with useEffect, updates with PUT).

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Notes

- Server components (`page.js` for Home and Post Detail) handle SSR fetching.
- Client components (`create/page.js`, `posts/[id]/edit/page.js`, `DeleteButton.js`) are marked with `"use client"` since they use `useState`, `useEffect`, and `useRouter`.
- Error handling included for 404/500 responses with user-facing messages.
- Loading states shown during fetch/save/delete operations.
- Responsive grid layout via CSS in `styles/globals.css`.
=======
# MyBlog
>>>>>>> e149842bb2c78fd9e05bb31c7188d64239dbb7aa
