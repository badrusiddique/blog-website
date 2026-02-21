# Backend Setup

This folder contains the Express + MongoDB API for the Blog Website project.

## Install

```bash
npm install
```

## Environment Variables

Create a `.env` file in `backend/` with the values below.

### Development

```env
MONGO_URI=
GOOGLE_CLIENT=
GOOGLE_SECRET=
COOKIE_KEY=
TOKEN_SECRET=
CLOUD_NAME=
CLOUD_API_KEY=
CLOUD_API_SECRET=
PASS=
PORT=5002
REACT_APP_BACKEND_URL=http://localhost:5002
REACT_APP_FRONTEND_URL=http://localhost:3000
EMAIL_ID=
```

### Production (optional)

```env
MONGO_URI_PRODUCTION=
GOOGLE_CLIENT_PRODUCTION=
GOOGLE_SECRET_PRODUCTION=
COOKIE_KEY_PRODUCTION=
TOKEN_SECRET_PRODUCTION=
CLOUD_NAME_PRODUCTION=
CLOUD_API_KEY_PRODUCTION=
CLOUD_API_SECRET_PRODUCTION=
PASS_PRODUCTION=
PORT_PRODUCTION=
EMAIL_ID_PRODUCTION=
REACT_APP_BACKEND_URL_PRODUCTION=
REACT_APP_FRONTEND_URL_PRODUCTION=
```

## Variable Notes

- `MONGO_URI`: MongoDB connection URI
- `GOOGLE_CLIENT` / `GOOGLE_SECRET`: Google OAuth credentials
- `COOKIE_KEY`: cookie/session secret
- `TOKEN_SECRET`: JWT signing secret
- `CLOUD_NAME`, `CLOUD_API_KEY`, `CLOUD_API_SECRET`: Cloudinary credentials
- `PASS` and `EMAIL_ID`: SMTP app password + sender email for mail flows
- `PORT`: API port (default `5002`)

## Run

```bash
npm start
```

## Tests

```bash
npm test
npm run test:unit
npm run test:integration
```
