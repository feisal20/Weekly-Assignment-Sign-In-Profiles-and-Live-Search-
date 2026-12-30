# Commonplace Communities Platform

A React + TypeScript + Vite community directory with sign-in, registration, persistent demo sessions, editable profiles, membership actions, and debounced live search.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite. Create an account from **Sign up**, then edit your profile and join a community. The demo account and session survive browser reloads in the same browser.

## Build

```bash
npm run build
npm run preview
```

## Implementation notes

- `useDebounce` delays search updates by 300 ms. Each search effect owns an `AbortController`, and cleanup cancels stale requests.
- `AuthProvider` exposes `useAuth`, `login`, `register`, `logout`, `refreshMe`, profile updates, and community joining. `RequireAuth` protects `/profile`.
- The included auth and search services are **local demo adapters** using `localStorage` and in-memory community data. They make the assignment runnable without an API server. Replace these adapters with your real backend endpoints before production; client-side localStorage authentication is not secure for production, and passwords should never be stored this way in a deployed system.
