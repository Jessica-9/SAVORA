# SAVORA – Restaurant Menu Management System

SAVORA is a full-stack restaurant menu management application built using the MERN stack.

It allows customers to browse restaurant menu items, check their availability, and contact the restaurant. Administrators can manage menu items and customer messages through a secure admin dashboard.

The main goal of this project is to replace traditional hardcopy menus with a digital solution that makes menu updates easier and faster.

# FEATURES

## Customer Features
-Browse restaurant menu items.
-Filter menu items by category.
-View item descriptions and prices.
-Check menu item availability.
-Submit messages through the contact form.

## Admin Features
-Secure admin login
-JWT-based authentication
-Protected admin routes
-Add new menu items
-Update existing meni items
-Delete menu items
-Toggle menu item availability
-View and delete customer messages
-View dashboard statistics
-Logout functionality

## TECHNOLOGY STACK
-Frontend:React.js,CSS
-Backend:Node.js,Express.js
-Database:MongoDB
-Authentication:JWT,bcrypt

## Project Structure

MenuApplication/
│
├── client/
│   ├── public/
│   └── src/
│       ├── assets/
│       ├── components/
│       ├── pages/
│       ├── routes/
│       ├── App.jsx
│       ├── App.css
│       ├── index.css
│       └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── createAdmin.js
│   └── index.js
│
└── README.md


## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd MenuApplication
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside the server folder and configure the following variables:

```env
PORT=5000
MONGO_URL=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Start the backend server:

```bash
npm start
```

### 3. Frontend Setup

Open a new terminal:

```bash
cd client
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## Author

**Jessica-9**

Role: Fresher Full-Stack Developer

GitHub: [https://github.com/Jessica-9](https://github.com/Jessica-9)

