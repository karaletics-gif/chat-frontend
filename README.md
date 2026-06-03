# Real-Time Chat Application Frontend

A modern React.js frontend for a real-time one-to-one chat application powered by Node.js, MongoDB, JWT Authentication, and Socket.IO.

## Features

* User Registration
* User Login
* JWT Authentication
* Real-Time Messaging
* User List Sidebar
* Chat History
* Auto Scroll to Latest Message
* Online User Communication
* Responsive Layout
* Socket.IO Integration

---

# Tech Stack

* React.js
* React Router DOM
* Axios
* Socket.IO Client
* JavaScript (ES6+)
* HTML5
* CSS3

---

# Project Structure

```text
chat-frontend/
│
├── public/
│
├── src/
│   ├── pages/
│   │   ├── Login.js
│   │   ├── Register.js
│   │   └── Chat.js
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.js
│   ├── index.js
│   └── App.css
│
├── package.json
├── .gitignore
└── README.md
```

---

# Prerequisites

Before running the frontend, make sure:

* Node.js is installed
* Backend server is running
* MongoDB is connected
* Backend API is available

Example:

```text
Backend URL:
http://localhost:5000
```

---

# Installation

Clone repository:

```bash
git clone <repository-url>

cd chat-frontend
```

Install dependencies:

```bash
npm install
```

---

# Environment Configuration

Update API base URL inside:

```text
src/services/api.js
```

Example:

```javascript
import axios from 'axios';

const API = axios.create({
    baseURL: 'http://localhost:5000/api'
});

export default API;
```

---

# Running Application

Development Mode

```bash
npm start
```

Application will start on:

```text
http://localhost:3000
```

---

# Build for Production

```bash
npm run build
```

Production build will be generated inside:

```text
build/
```

---

# Application Flow

## Registration

User creates an account using:

```text
/register
```

---

## Login

User authenticates using:

```text
/
```

JWT token is stored in:

```javascript
localStorage
```

---

## Chat

After successful login:

```text
/chat
```

User can:

* View all users
* Select a user
* View chat history
* Send messages
* Receive messages instantly

---

# Socket.IO Events

## Join

```javascript
socket.emit(
    'join',
    userId
);
```

---

## Send Message

```javascript
socket.emit(
    'privateMessage',
    {
        senderId,
        receiverId,
        message
    }
);
```

---

## Receive Message

```javascript
socket.on(
    'newMessage',
    (data) => {
        console.log(data);
    }
);
```

---

# Authentication

JWT token is stored after login:

```javascript
localStorage.setItem(
    'token',
    token
);
```

User details:

```javascript
localStorage.setItem(
    'userId',
    user._id
);

localStorage.setItem(
    'userName',
    user.name
);
```

---

# Available Scripts

Start development server:

```bash
npm start
```

Run tests:

```bash
npm test
```

Create production build:

```bash
npm run build
```

---

# Dependencies

```json
{
  "axios": "^latest",
  "react-router-dom": "^latest",
  "socket.io-client": "^latest"
}
```

---

# Future Enhancements

* Online/Offline Status
* Typing Indicators
* Read Receipts
* Dark Mode
* Group Chat
* Media Sharing
* Voice Messages
* Push Notifications
* Emoji Support
* User Profile Management

---

# Backend Repository

This frontend requires the corresponding Node.js backend application.

Backend Features:

* JWT Authentication
* MongoDB Database
* Socket.IO Server
* Message Storage
* User Management

---

# Author

Ajeet Kumar

Senior PHP Developer | React & Node.js Learner

---

# License

MIT License
