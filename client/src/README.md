# ApplyTrack – Job Application Tracker

ApplyTrack is a MERN stack web application that helps users organize and track their job applications in one place.

## Features

- Dashboard with application statistics.
- Add new job applications.
- View saved applications.
- Edit application details.
- Delete applications.
- Update application status.
- Search applications by company, role, or location.
- Filter applications by status.
- Persistent data storage using MongoDB.

## Technology Stack

**Frontend**
- React.js
- Vite
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

## Project Structure

```text
ApplyTrack/
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── api.js
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ApplyTrack
```

### 2. Install frontend dependencies

```bash
cd client
npm install
```

### 3. Install backend dependencies

```bash
cd ../server
npm install
```

### 4. Configure environment variables

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
CLIENT_URL=http://localhost:5173
```

Never upload your actual `.env` file or database credentials to GitHub.

### 5. Run the backend

```bash
cd server
npm run dev
```

### 6. Run the frontend

Open another terminal:

```bash
cd client
npm run dev
```

Open `http://localhost:5173` in your browser.

## Application Status Options

- Applied
- Interview
- Selected
- Rejected

## Future Improvements

- User authentication.
- Application deadline reminders.
- Data visualization and analytics.
- Export application records.
- Deployment with a public URL.

## Project Purpose

This project demonstrates full-stack development using MongoDB, Express.js, React.js, and Node.js, including REST API integration and database operations.

## Author

Developed as a Software Developer Intern technical assessment project.