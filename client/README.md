# Client Setup

This folder contains the React frontend for the Blog Website project.

## Install

```bash
npm install
```

## Environment Variables

Create a `.env` file in `client/`:

```env
REACT_APP_BACKEND_URL=http://localhost:5002
REACT_APP_FRONTEND_URL=http://localhost:3000
```

- `REACT_APP_BACKEND_URL`: backend API base URL
- `REACT_APP_FRONTEND_URL`: frontend base URL

## Run in Development

```bash
npm start
```

App runs at `http://localhost:3000`.

## Build

```bash
npm run build
```

Generates an optimized production build in `build/`.

## Test

```bash
npm test
```
