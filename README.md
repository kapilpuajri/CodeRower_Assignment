# CodeRower_Assignment

# Assignment Project - Backend & Frontend

This project implements a REST API backend and frontend as per the assignment requirements.

## Technology Stack

- **Backend**: Node.js with Express.js
- **Frontend**: HTML, CSS, JavaScript
- **Database**: MongoDB (cloud connection)

## Project Structure

```
assignment-project/
├── backend/
│   ├── server.js              # Express server with REST API endpoints
│   ├── package.json           # Backend dependencies
│   └── insertDummyData.js     # Script to insert dummy data into MongoDB
├── frontend/
│   ├── index.html             # Task 1: Fetch Config page
│   └── update.html            # Task 2: Update Remark page
└── README.md                  # This file
```

## Setup Instructions

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Insert dummy data (first time only):
```bash
node insertDummyData.js
```

4. Start the server:
```bash
node server.js
```

The backend server will run on `http://localhost:8080`

### Frontend Setup

1. Simply open `frontend/index.html` in your web browser
2. Or use a simple HTTP server (optional):
```bash
cd frontend
python -m http.server 3000
```
Then open `http://localhost:3000` in your browser

## API Endpoints

### GET /api/configurations/:id
Fetches a configuration by ID and returns a 2D array.

**Example:**
```
GET http://localhost:8080/api/configurations/qwertyuiop
```

**Response:**
```json
[
  ["sym1", "sym2", "sym3"],
  ["sym4", "sym6", "sym8"],
  ["sym5", "sym1", "sym0"]
]
```

### PUT /api/configurations/:id
Updates the remark field for a configuration.

**Request:**
```
PUT http://localhost:8080/api/configurations/qwertyuiop
Body: { "remark": "I am done with task" }
```

**Response:**
```json
{
  "message": "success"
}
```

## Features

### Frontend Task 1: Fetch Config
- Input field for configuration ID
- Submit button to fetch configuration
- Displays the fetched 2D array result

### Frontend Task 2: Update Remark
- TextBox for configuration ID
- TextArea for remark text
- Submit button to update remark
- Shows success message on completion

## Notes

- MongoDB connection is configured to use the provided connection string
- CORS is enabled for frontend-backend communication
- The application follows REST API principles as required
