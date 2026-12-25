# Next.js Notes & Data Fetching Project

## Routing

Next.js-এ routing করার জন্য `app` folder ব্যবহার করা হয় (App Router)।

```text
src/
 └── app/
      ├── page.tsx
      ├── about/
      │    └── page.tsx
      └── contact/
           └── page.tsx
```

| File | URL |
| :--- | :--- |
| `app/page.jsx` | `/` |
| `app/about/page.jsx` | `/about` |
| `app/contact/page.tsx` | `/contacts` |

## Nested Routing

```text
src/
 └── app/
      └── dashboard/
           ├── page.tsx
           ├── profile/
           │    └── page.tsx
           ├── settings/
           │    └── page.tsx
           └── analytics/
                └── page.tsx
```

| File | URL |
| :--- | :--- |
| `app/dashboard/page.jsx` | `/dashboard` |
| `app/dashboard/profile/page.jsx` | `/dashboard/profile` |
| `app/dashboard/settings/page.jsx` | `/dashboard/settings` |

## Dynamic Routing (Details Page)

Next.js-এ কোনো নির্দিষ্ট item-এর details page দেখানোর জন্য Dynamic Routing ব্যবহার করা হয়।
Folder name-এর মধ্যে `[ ]` ব্যবহার করে dynamic route তৈরি করতে হয়।

**Folder Structure:**

```text
src/
 └── app/
      └── products/
           ├── page.tsx
           └── [productId]/
                └── page.tsx
```

| File | URL |
| :--- | :--- |
| `app/products/page.tsx` | `/products` |
| `app/products/[productId]/page.tsx` | `/products/1` |

---

# Project Documentation (data-fetch)

This is a basic Next.js (App Router) learning project focused on **Routing**, **Dynamic Routing**, **Components**, and **Data Fetching** using both a local mock API (`json-server`) and an external REST API.

## Tech Stack

- **Framework:** Next.js `16.4.6` (App Router)
- **Library:** React `19.3.0`
- **Styling:** Tailwind CSS `4.3.3` + DaisyUI `5.8.2`
- **Mock Backend:** `json-server` (`db.json` on port `5000`)

## Project File Structure

```text
data-fetch/
├── db.json                        # Local mock database for json-server (books & products)
├── package.json                   # Project dependencies & scripts
└── src/
    ├── app/
    │   ├── layout.js              # Root layout (wraps all pages)
    │   ├── page.js                # Home page (/)
    │   ├── globals.css            # Global styles (Tailwind + DaisyUI)
    │   ├── books/
    │   │   ├── page.jsx           # All books page (/books)
    │   │   └── [bookId]/
    │   │       └── page.jsx       # Dynamic book details page (/books/1)
    │   ├── posts/
    │   │   └── page.jsx           # All posts page (/posts)
    │   └── products/
    │       └── page.jsx           # All products page (/products)
    └── components/
        ├── BookCard.jsx           # Card UI for each book
        ├── Header.jsx             # Navigation header
        └── Product.jsx            # Card UI for each product
```

| File | URL | Description |
| :--- | :--- | :--- |
| `src/app/page.js` | `/` | Home page |
| `src/app/books/page.jsx` | `/books` | Displays all books fetched from `json-server` |
| `src/app/books/[bookId]/page.jsx` | `/books/[bookId]` | Dynamic details page for a single book |
| `src/app/posts/page.jsx` | `/posts` | Displays all posts fetched from JSONPlaceholder |
| `src/app/products/page.jsx` | `/products` | Displays all products fetched from `json-server` |

## API Connection & Data Fetching

All data fetching in this project is done inside **Server Components** using `async/await` and the native `fetch()` API.

### 1. Local Mock API (`json-server`)
`db.json` acts as the local database, served on `http://localhost:5000` via `npm run server`.

- **Books List (`src/app/books/page.jsx`):**
  - Fetches from `http://localhost:5000/books` using `getBooks()`.
  - Renders each book using the `BookCard` component.
- **Book Details (`src/app/books/[bookId]/page.jsx`):**
  - Uses `generateStaticParams()` to pre-generate routes for the first 5 books.
  - Fetches a single book from `http://localhost:5000/books/${bookId}` with `{ cache: "no-store" }` (always fetches fresh data on request).
  - Calls `notFound()` if the book is not found.
- **Products List (`src/app/products/page.jsx`):**
  - Fetches from `http://localhost:5000/products` with `{ cache: "force-cache" }` (caches the response).
  - Renders each product using the `Product` component.

### 2. External API (JSONPlaceholder)
- **Posts List (`src/app/posts/page.jsx`):**
  - Fetches from `https://jsonplaceholder.typicode.com/posts` using `getPosts()`.
  - Displays `userId`, `id`, `title`, `body`, and a `Details` link (`/posts/${post.id}`).

### 3. Caching in `fetch()` (Next.js Data Fetching)

Next.js-এ `fetch()` ব্যবহার করার সময় ৩ ভাবে caching control করা যায়:

1. **Force Cache (`cache: "force-cache"`):**
   - ডেটা একবার fetch করে cache করে রাখে (Static Data)। বারবার API call হয় না।
   - এই প্রজেক্টে `src/app/products/page.jsx`-এ ব্যবহার করা হয়েছে:
     ```js
     const res = await fetch("http://localhost:5000/products", {
       cache: "force-cache",
     });
     ```

2. **No Store (`cache: "no-store"`):**
   - কোনো ডেটা cache করে না। প্রতিবার page load হলে server থেকে নতুন (fresh) ডেটা fetch করে (Dynamic Data)।
   - এই প্রজেক্টে `src/app/books/[bookId]/page.jsx`-এ ব্যবহার করা হয়েছে:
     ```js
     const res = await fetch(`http://localhost:5000/books/${bookId}`, {
       cache: "no-store",
     });
     ```

3. **Time-based Revalidation (`next: { revalidate: seconds }`):**
   - নির্দিষ্ট সময় (যেমন `60` সেকেন্ড) পর পর cache আপডেট করে নতুন ডেটা আনে:
     ```js
     const res = await fetch("http://localhost:5000/books", {
       next: { revalidate: 60 },
     });
     ```

## How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the mock API server (`json-server` on port 5000):**
   ```bash
   npm run server
   ```

3. **Start the Next.js development server (in a separate terminal):**
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.
"# Next-JS-Fundamental" 
