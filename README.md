# Full-Stack Student Management Application

This is a full-stack application for managing students, built with Flask (backend) and React (frontend).

## Project Structure

- `backend/` - Flask API server
- `frontend/` - React client application

## Backend Setup

1. Navigate to the backend directory:
   ```
   cd backend
   ```

2. Install dependencies:
   ```
   pip install -r requirements.txt
   ```

3. Run the Flask server:
   ```
   python app.py
   ```

The backend will run on http://localhost:5000

## Frontend Setup

1. Navigate to the frontend directory:
   ```
   cd frontend
   ```

2. Install dependencies:
   ```
   npm install
   ```

3. Start the React development server:
   ```
   npm start
   ```

The frontend will run on http://localhost:3000

## API Endpoints

- GET /students - Retrieve all students
- GET /student/<id> - Retrieve a single student by ID
- POST /student - Add a new student
- PUT /student/<id> - Update an existing student
- DELETE /student/<id> - Delete a student

## Features

- View all students
- Add new students
- Edit existing students
- Delete students
- Real-time updates after operations