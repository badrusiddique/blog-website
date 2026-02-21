# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a MERN stack blogging platform (Version 2.0) that supports multi-user blogging with features including user authentication (email/Google OAuth), blog creation/editing, social interactions (likes, comments, bookmarks, follows), and content categorization.

## Architecture

### Monorepo Structure
- **`/backend`**: Node.js/Express API server
- **`/client`**: React SPA frontend

### Backend Architecture

**Entry Point**: `backend/index.js`
- Express server with MongoDB/Mongoose
- Session management via express-session with MongoDB store
- Passport.js for Google OAuth2 authentication
- CORS configured for frontend-backend communication
- File upload support via express-fileupload


**Test**:
1. **unit** (`backend/tests/unit/`): Unit tests for individual controller functions
2. **integration** (`backend/tests/integration/`): Integration tests for API routes

**Core Layers**:
1. **Routes** (`backend/routes/`):
   - `health.js`: Health check endpoint (public, no auth required)
   - `user.js`: User auth, profiles, bookmarks, likes, follows, search
   - `post.js`: Blog CRUD, comments, views, likes
   - `upload.js`: Image/file uploads

2. **Controllers** (`backend/controllers/`):
   - `health.js`: Health check controller (returns 200 OK with status, timestamp, uptime)
   - `user.js`: User management and social features
   - `post.js`: Post operations
   - `Auth.js`: Google OAuth handlers
   - `verifyemail.js`: Email verification flow

3. **Models** (`backend/models/`):
   - `User.js`: User schema with bookmarks, likes, posts arrays, following/followers
   - `Post.js`: Blog schema with title, description, category (enum: food/travelling/lifestyle/tech), content, views, likes, comments array
   - `emailverify.js`: Email verification codes
   - `Code.js`: Password reset codes

4. **Middleware** (`backend/middleware/`):
   - `auth.js`: JWT token verification (extracts token from Authorization header)
   - `req.js`: Request processing utilities

5. **Helpers** (`backend/helper/`):
   - `token.js`: JWT generation
   - `validation.js`: Input validation
   - `mail.js`, `mailverifymail.js`, `reportmail.js`: Email sending via Nodemailer
   - `cookie.js`: Cookie management
   - `gen_code.js`: Verification code generation

6. **Config** (`backend/config/`):
   - `keys.js`: Imports from `dev.js` or `prod.js` based on NODE_ENV
   - Environment variables: MONGO_URI, TOKEN_SECRET, COOKIE_KEY, FRONTEND_URL, BACKEND_URL, PORT

**Authentication Flow**:
- JWT tokens stored in Authorization header (Bearer token)
- Google OAuth via Passport.js (`backend/servises/passport.js`)
- Email verification required for email/password registration
- Session cookies with sameSite/secure settings for production

### Frontend Architecture

**Entry Point**: `client/src/index.js` → `client/src/App.js`

**State Management**:
- Redux with combined reducers (`client/src/reducers/index.js`):
  - `userReducer`: User state
  - `postReducer`: Posts state

**Routing** (`client/src/App.js`):
- Public routes: HomePage, ArticlePage, TopicPage, ResetPassword
- Protected routes (via `LoggedInRoutes`): WritePost, EditPost, Profile
- Auth-only routes (via `NotAllowedLoggedInRoutes`): Auth page, Google callback

**Component Structure**:
- **Pages** (`client/src/pages/`): Route-level components
  - `HomePage.js`: Main feed with category filtering
  - `ArticlePage.js`: Individual blog view (uses URL params)
  - `Profile.js`: User profile
  - `TopicPage.js`: Category-filtered posts
  - `write/WritePost.js`, `write/Editpost.js`: Blog editor

- **Components** (`client/src/components/`):
  - `Navbar.js`: Site navigation
  - `article/Article.js`: Article display
  - `write/Editor.js`, `write/EditorP.js`: Rich text editor (Jodit React)
  - `profile/UserProfile.js`: Profile display
  - `profileOftherUser/ProfileOfOtherUser.js`: Other users' profiles
  - `home/post/`, `home/card/`, `home/breaker/`: Home page sections
  - `footer/Footer.js`: Site footer

**Key Libraries**:
- `jodit-react`: Rich text editor
- `react-router-dom` v6: Routing
- `axios`: HTTP client
- `react-hot-toast`: Notifications
- `@react-oauth/google`: Google Sign-In
- `react-web-share`: Social sharing
- `dompurify`: XSS protection
- `jspdf`, `html-to-image`: Export functionality

## Development Commands

### Backend
```bash
cd backend
npm install
npm start          # Runs nodemon index.js (auto-restart on changes)
npm test           # Run all tests (unit + integration)
npm run test:unit  # Run unit tests only
npm run test:integration  # Run integration tests only
npm run test:watch # Run tests in watch mode
```

**Requirements**:
- MongoDB connection (set MONGO_URI in `.env`)
- Environment variables in `backend/config/dev.js` or `backend/config/prod.js`
- Jest and supertest installed for running tests

### Frontend
```bash
cd client
npm install
npm start          # Starts React dev server on port 3000
npm run build      # Production build
npm test           # Run tests
```

### Full Stack Development
1. Start backend: `cd backend && npm start` (default port 5002 or PORT env var)
2. Start frontend: `cd client && npm start` (port 3000)
3. Frontend proxies API requests to backend

## Key Patterns & Conventions

### API Communication
- Backend expects JWT in `Authorization: Bearer <token>` header for protected routes
- Frontend uses axios to communicate with backend
- CORS configured for cross-origin requests between frontend/backend URLs

### Blog Categories
Posts must have one of four categories (enum in Post model):
- `food`
- `travelling`
- `lifestyle`
- `tech`

### User Relationships
- User model stores `following` array (users being followed)
- User model has `followerscount` field (number of followers)
- Bookmarks and likes stored as arrays in User model
- Posts array tracks user's created posts

### Comments Structure
Comments are embedded in Post model as array with:
- `comment`: text content
- `commentBy`: ObjectId reference to User
- `image`: commenter's profile image

### Protected Routes Pattern
Frontend uses two route wrapper components:
- `LoggedInRoutes`: Requires authentication (redirects to /auth)
- `NotAllowedLoggedInRoutes`: Blocks authenticated users (redirects to /)

### Email Verification
- New registrations create entry in emailverify collection
- Verification codes generated and emailed
- Users must verify before full access

## Environment Setup

Backend requires configuration in `backend/config/dev.js` (or `prod.js`):
```javascript
module.exports = {
  MONGO_URI: "mongodb://...",
  TOKEN_SECRET: "jwt-secret",
  COOKIE_KEY: "session-secret",
  FRONTEND_URL: "http://localhost:3000",
  BACKEND_URL: "http://localhost:5002",
  PORT: 5002,
  // Email service credentials for Nodemailer
  // Cloudinary config for image uploads
  // Google OAuth credentials
}
```

## Common Development Patterns

### Adding New API Endpoint
1. Implement controller function in `backend/controllers/*.js`
2. Create unit test in `backend/tests/unit/*.controller.test.js` for the controller
3. Define route in `backend/routes/*.js`
4. Create integration test in `backend/tests/integration/*.route.test.js` for the route
5. Add middleware (`authUser`) if authentication required
6. Update frontend to call endpoint via axios

**Testing Requirements**:
- Every new route must have both unit tests (controller) and integration tests (route)
- Unit tests should test controller logic in isolation with mocked req/res
- Integration tests should test the full HTTP endpoint using supertest
- Tests must pass before the feature is considered complete

### Adding New Blog Category
1. Update enum in `backend/models/Post.js` schema
2. Update frontend category filters/dropdowns

### Working with Authentication
- Protected routes use `authUser` middleware from `backend/middleware/auth.js`
- Middleware extracts JWT from header, verifies, and adds `req.user`
- Frontend stores token and includes in axios headers