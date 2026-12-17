# ApplyTrack – MERN Stack Job Application Tracker

ApplyTrack is a web-based job application tracking system built using the MERN stack. It helps users organize job applications, monitor application statuses, and manage their job search in one place.

## Features

- **Dashboard:** View total applications and status-wise statistics.
- **Add Applications:** Save company name, job role, location, job type, application date, job link, and notes.
- **View Applications:** Display saved applications in a structured table.
- **Edit Applications:** Update previously saved application details.
- **Delete Applications:** Remove applications that are no longer needed.
- **Update Status:** Track applications as Applied, Interview, Selected, or Rejected.
- **Search:** Find applications by company, role, or location.
- **Filter:** Filter applications based on their current status.
- **Database Persistence:** Store application records in MongoDB Atlas.

## Technology Stack

**Frontend**
- React.js
- Vite
- JavaScript
- Axios
- CSS

**Backend**
- Node.js
- Express.js
- Mongoose

**Database**
- MongoDB Atlas

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Code0 VS Code Extension

## Project Structure

```text
ApplyTrack/
│
├── client/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── api.js
│   └── package.json
│
├── server/
│   ├── config/
│   │   └── db.js
│   ├── controllers/
│   │   └── applicationController.js
│   ├── middleware/
│   │   └── errorMiddleware.js
│   ├── models/
│   │   └── Application.js
│   ├── routes/
│   │   └── applicationRoutes.js
│   ├── .env
│   ├── server.js
│   └── package.json
│
└── README.md
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Akshay11042005/ApplyTrack.git
cd ApplyTrack
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` folder.

Add the following configuration:

```env
PORT=5000
MONGO_URI=your_mongodb_atlas_connection_string
CLIENT_URL=http://localhost:5173
```

Replace the MongoDB placeholder with your own MongoDB Atlas connection string. Never publish database credentials.

### 4. Start the Backend

From the `server` folder, run:

```bash
npm run dev
```

The backend API runs at:

`http://localhost:5000`

### 5. Install Frontend Dependencies

Open a second terminal:

```bash
cd client
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

Open the local URL shown by Vite, usually:

`http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/applications` | Retrieve all applications |
| GET | `/api/applications/stats` | Retrieve dashboard statistics |
| GET | `/api/applications/:id` | Retrieve an application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

## Application Statuses

- Applied
- Interview
- Selected
- Rejected

## Code0 Extension Activities

This project was developed with assistance from the Code0 VS Code extension.

Document the actual Code0 activities performed during development below. Include screenshots or other evidence and independent verification for each activity as required by the assessment.

1. **Activity 1:** [Describe the actual task and result]
2. **Activity 2:** [Describe the actual task and result]
3. **Activity 3:** [Describe the actual task and result]

Add further activities only when supported by actual usage and evidence.

## Future Improvements

- User authentication and individual accounts.
- Application reminders and notifications.
- Resume management.
- Data visualization and analytics.
- Deployment for public access.

## Author

**Akshay Dumpala**

GitHub: https://github.com/Akshay11042005

---

This project was developed as part of a Software Developer Intern technical assessment.
