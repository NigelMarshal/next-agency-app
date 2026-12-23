# Next Agency App

A full stack NextJS POC. It includes various features such as user authentication, blog posts and an admin panel for managing content.

## Technologies Used

- **Next.js** 16
- **React** 19
- **NextAuth.js** 5 (beta)
- **Mongoose** 9
- **CSS Modules**

## How to run it

You need Node.js 20.19 or newer and a MongoDB database.

```bash
git clone https://github.com/NigelMarshal/next-agency-app.git
cd next-agency-app
npm install
```

Make a file `.env.local` in the root folder with these names and your own values:

- `MONGO`: the connection string of the database
- `AUTH_SECRET`: a long random text
- `GITHUB_ID` and `GITHUB_SECRET`: from a GitHub OAuth app, only for "Login with Github"
- `AUTH_TRUST_HOST`: `true`, only for `npm start` on your own machine or server

```bash
npm run dev     # development, http://localhost:3000
npm run build   # production build
npm start       # runs the production build, http://localhost:3000
npm run lint    # ESLint
```

Keep port 3000: the blog pages load their posts from `http://localhost:3000`. There are no tests.

The admin page opens only for a user with `isAdmin: true` in the `users` collection. Set that in the database.
