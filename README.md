# FinTrack — Personal Finance Tracker

FinTrack is a responsive finance tracker built with React and Redux Toolkit. It helps you record income/expenses, manage budgets, and keep account balances in sync. The project is structured with feature slices and async thunks to stay ready for API integration later in the course.

## Features

- Dashboard with totals, recent activity, and top spending categories
- Transactions: add, filter, and delete entries
- Budgets: create monthly limits and track progress
- Settings: manage accounts and categories
- Local storage persistence with async thunks simulating API calls
- Responsive layout for desktop, tablet, and mobile

## Tech Stack

- React + Vite
- Redux Toolkit + React Redux
- React Router

## Project Structure (short)

```
src/
  app/            # store + hooks
  components/     # reusable UI components
  features/       # slices, thunks, feature UI
  layouts/        # app layout
  pages/          # routes
  routes/         # app routing
  services/       # fake API + storage
  shared/         # constants + seed data
  utils/          # formatting helpers
```

## Getting Started

```bash
npm install
npm run dev
```

Open the app at the URL shown in your terminal.

## Demo

Add your deployed URL here after publishing (Vercel/Netlify):

```
https://your-demo-url
```

## Notes for Future API Integration

The app already uses async thunks and a service layer (`src/services/api`) to emulate network requests. Replace the fake API calls with real endpoints when the backend is ready.
