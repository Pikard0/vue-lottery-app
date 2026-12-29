# Vue Lottery App

Vue 3 single-page application for managing a lottery workflow and user accounts. The project demonstrates routing, state management, form validation and authenticated API requests.

## Features

- Vue Router navigation;
- Pinia authentication state;
- user listing, search, creation, editing and deletion;
- form validation with VeeValidate and Yup;
- access-token refresh flow;
- responsive styling with Sass.

## Stack

Vue 3, TypeScript, Vite, Pinia, Vue Router, VeeValidate, Yup and Sass.

## Run locally

```bash
npm install
npm run dev
```

Quality checks:

```bash
npm run type-check
npm run build
npm run lint
```

The API base URL is configured with `VITE_API_URL`; see `.env.example`.
