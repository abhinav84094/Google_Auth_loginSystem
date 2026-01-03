# Google Auth Login System (MERN Stack)

This project implements a **Google Authentication Login System** using the MERN stack — **React** (frontend), **Node.js + Express** (backend), and **MongoDB** (database). Users can log in with their Google accounts, and their info is stored in MongoDB.

---

##  Features

-  Google OAuth login with secure token verification  
-  React frontend with Google Login button  
-  Express backend API to verify Google ID token  
-  User data stored in MongoDB  
-  JWT token generation for user authentication

---

##  Tech Stack

| Layer | Technology |
|-------|------------|
| Frontend | React, Vite, @react-oauth/google |
| Backend | Node.js, Express |
| Database | MongoDB Atlas |
| Authentication | Google OAuth 2.0, JWT |

---


##  Project Structure
```
Google_Auth_loginSystem/
├── backend/
│ ├── controllers/
│ ├── routes/
│ ├── models/
│ └── index.js
├── frontend/
│ ├── src/
│ │ ├── components/
│ │ ├── api.js
│ │ └── App.jsx
├── .env
└── README.md
```

## showing how Google login works with backend, MongoDB, and pending approval logic
```
Frontend (React)
┌─────────────────────────────┐
│ User clicks "Login with Google" │
└───────────────┬─────────────┘
                │
                ▼
Google OAuth (GSI)
┌──────────────────────────────────────────────┐
│ Google verifies user, returns credential JWT │
│ Payload includes: email, name, picture, sub │
└───────────────┬────────────────────────────┘
                │
                ▼
Backend (Node.js / Express)
┌──────────────────────────────┐
│ POST /api/auth/google        │
│ Receives credential          │
│ Verifies JWT with Google API │
└───────────────┬─────────────┘
                │
                ▼
MongoDB User Check
┌────────────────────────────────────────────┐
│ User.findOne({ email })                     │
│                                            │
│ If exists:                                 │
│   → return existing user                   │
│ Else:                                      │
│   → Create new user with:                  │
│       name, email, googleId, profileImage │
│       status = "pending"                  │
│       role = "user"                        │
└───────────────┬────────────────────────────┘
                │
                ▼
Backend Response
┌────────────────────────────────────────────┐
│ Generate JWT (token)                        │
│ Return JSON:                                │
│ { token: <jwt>, user: <MongoDB user doc> } │
└───────────────┬────────────────────────────┘
                │
                ▼
Frontend (React)
┌────────────────────────────────────────────┐
│ Receive token + user object                 │
│ Save to state / localStorage                │
│ user.status = "pending" → show WaitingApproval page │
└────────────────────────────────────────────┘
```

























---

##  Setup Instructions

### 1. Clone the repository

```bash
git clone https://github.com/abhinav84094/Google_Auth_loginSystem.git
cd Google_Auth_loginSystem


cd backend
npm install
```

## Create a .env file in the backend folder with:
```
PORT=3000

DB_URL=your_mongo_db_connection_string

GOOGLE_CLIENT_ID=your_google_oauth_client_id

JWT_SECRET=your_jwt_secret

JWT_TIMEOUT=7d
```

## Start Server
```
npm start
```

## Setup Frontend
```
cd ../frontend
npm install
```

## Create a .env.local file in the frontend folder
```
VITE_GOOGLE_CLIENT_ID=your_google_oauth_client_id
```

## Start the frontend:
```
npm run dev
````

---

##  Conclusion

This project demonstrates a complete **Google Authentication Login System** using the MERN stack.  
It covers frontend Google OAuth integration, secure backend token verification, user storage in MongoDB, and JWT-based authentication.

This repository is ideal for:
- Learning Google OAuth in real-world projects
- Understanding secure authentication flows
- Using React with a Node.js backend

If you found this project helpful, feel free to ⭐ the repository and explore further enhancements like role-based access, refresh tokens, or protected routes.

Happy Coding! 

