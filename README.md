# Blog Website (MERN)

A full-stack blogging platform built with MongoDB, Express, React, and Node.js.

Maintained by [badrusiddique](https://github.com/badrusiddique). This repository is a maintained fork.

## Features

- User authentication (email/password + Google OAuth)
- Email verification and password reset flows
- Create, edit, delete, and view blog posts
- Like, bookmark, save, comment, and share support
- User profiles and follow/unfollow social features
- Image upload support via Cloudinary

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose, JWT, Passport
- Frontend: React, Redux
- Infra/Services: Cloudinary, Nodemailer

## Project Structure

- `backend/` – API server, models, controllers, routes, tests
- `client/` – React frontend app

## Quick Start

### 1) Clone repository

```bash
git clone https://github.com/badrusiddique/blog-website.git
cd blog-website
```

### 2) Install dependencies

```bash
cd backend && npm install
cd ../client && npm install
```

### 3) Configure environment variables

- Backend variables: see `backend/README.md`
- Frontend variables: see `client/README.md`

### 4) Run locally

In one terminal:

```bash
cd backend
npm start
```

In another terminal:

```bash
cd client
npm start
```

App runs on `http://localhost:3000` and API typically on `http://localhost:5002`.

## Testing

From `backend/`:

```bash
npm test
```

## License

This project is licensed under the MIT License.