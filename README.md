# MERN Authentication System

A full-stack MERN authentication project with:

- Email or phone-based account verification
- OTP verification flow
- JWT authentication with HTTP-only cookies
- Forgot password and reset password flow via email
- Protected profile route (`/me`)

## Tech Stack

### Backend

- Node.js
- Express.js
- MongoDB + Mongoose
- JWT (`jsonwebtoken`)
- Bcrypt
- Nodemailer (email delivery)
- Twilio (SMS OTP)
- Cookie Parser + CORS

### Frontend

- React (Vite)
- React Router DOM
- Axios
- React Hook Form
- React Toastify
- Tailwind CSS

## Features

- User registration with:
  - Name
  - Email
  - Phone (India format validation: `+91XXXXXXXXXX`)
  - Password
  - Verification method selection (`email` or `phone`)
- OTP verification (5-digit code)
- Login with email + password
- JWT stored in secure HTTP-only cookie
- Auth persistence check (`/api/v1/user/me`)
- Logout endpoint to clear auth cookie
- Forgot password email with tokenized reset link
- Reset password using secure token

## Project Structure

```text
MERN-AUTH/
  BACKEND/
    app.js
    server.js
    config.env
    controllers/
    database/
    middlewares/
    models/
    routes/
    utils/

  FRONTEND/
    src/
      pages/
      App.jsx
      main.jsx
```

## API Endpoints

Base URL: `http://localhost:4000/api/v1/user`

- `POST /register` - Register user and send OTP via selected method
- `POST /otp-verification` - Verify OTP and activate account
- `POST /login` - Login user
- `GET /logout` - Logout user
- `GET /me` - Get current logged-in user (protected)
- `POST /password/forgot` - Send password reset email
- `PUT /password/reset/:token` - Reset password with token

## Environment Variables (Backend)

Create `BACKEND/config.env`:

```env
PORT=4000
FRONTEND_URL=http://localhost:5173

DB_URI=your_mongodb_connection_string

SMTP_HOST=smtp.gmail.com
SMTP_SERVICE=gmail
SMTP_PORT=465
USER_MAIL=your_email@gmail.com
USER_PASSWORD=your_email_app_password

TWILIO_SID=your_twilio_sid
TWILIO_AUTH_TOKEN=your_twilio_auth_token
TWILIO_PHONE_NUMBER=your_twilio_phone_number

COOKIE_EXPIRE=7
JWT_SECRET_KEY=your_strong_secret
JWT_EXPIRE=7d
```

## Authentication Flow

1. User registers and chooses verification method (`email` or `phone`).
2. Server creates a user (unverified) and sends OTP.
3. User submits OTP on verification page.
4. On successful verification, server issues JWT cookie.
5. Frontend checks auth status via `/me` and renders protected page.
6. Forgot password flow sends reset link to email.
7. Reset endpoint updates password and re-authenticates user.

## Notes

- OTP is currently implemented as a 5-digit code.
- Phone validation is currently restricted to Indian numbers (`+91`).
- Frontend API URLs are hardcoded to `http://localhost:4000` in page components.

## License

This project is for learning and personal portfolio use.
