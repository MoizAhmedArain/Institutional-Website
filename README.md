# Institutional Website Project

This is a complete full-stack web application for a School, built using React.js for the frontend and Node.js + Express + MongoDB for the backend.

## Project Structure

- `/src` - React Frontend
- `/server` - Express Backend API

## Prerequisites

- Node.js installed
- MongoDB installed and running locally, or a MongoDB Atlas URI

## Installation Guide

### Backend Setup

1. Open a terminal and navigate to the `/server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file in the `/server` directory and add your MongoDB URI:
   ```
   MONGO_URI=mongodb://127.0.0.1:27017/school_website
   PORT=5000
   ```
4. Start the backend server:
   ```bash
   node server.js
   ```

### Frontend Setup

1. Open a new terminal and navigate to the root directory (where the `src` folder is).
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the React development server:
   ```bash
   npm start
   ```
4. The website will open at `http://localhost:3000`.

## API Routes

- `POST /api/admin/login` - Admin authentication
- `POST /api/admissions` - Submit admission form
- `GET /api/courses` - List courses
- `POST /api/courses` - Create course
- `POST /api/attendance` - Mark attendance
- `GET /api/attendance/report` - Get monthly report
- `GET /api/ebooks` - List eBooks
- `POST /api/ebooks` - Upload eBook (multipart/form-data)

## Deployment Instructions

1. **Database:** Host MongoDB on MongoDB Atlas. Update the `MONGO_URI` environment variable.
2. **Backend:** Deploy the `/server` folder to a service like Render, Heroku, or an EC2 instance.
3. **Frontend:** Run `npm run build` in the root folder. Deploy the resulting `build` folder to Vercel, Netlify, or Firebase Hosting. Update API endpoints in `src/` to point to the deployed backend URL.
