#  Uber Clone – Ride Booking Application

## 1. Project Title

**Uber Clone – Full Stack Ride Booking Application**

A web-based ride-booking application inspired by Uber that allows users to register, log in, request rides, and manage their ride history.

---

## 2. Project Description

The Uber Clone is a full-stack web application developed to demonstrate the working of an online ride-booking platform.

The application allows users to create accounts, log in securely, enter pickup and drop-off locations, select ride types, request rides, and view their ride history.

The project uses React.js for the frontend, Node.js and Express.js for the backend, and Supabase PostgreSQL for database management and authentication.

This project is developed for educational and demonstration purposes.

---

## 3. Problem Statement

Traditional transportation booking methods can be time-consuming and inconvenient. Users need a simple platform to request rides and manage their transportation activities.

The objective of this project is to develop a web-based ride-booking system that provides an easy-to-use interface for users to book rides, manage requests, and access their ride information.

---

## 4. Objectives

The main objectives of this project are:

- To develop a user-friendly ride-booking application.
- To implement secure user registration and login.
- To allow users to enter pickup and drop-off locations.
- To provide different ride categories.
- To store ride information in a database.
- To allow users to view their ride history.
- To implement ride cancellation functionality.
- To understand full-stack web development.
- To integrate frontend, backend, and database technologies.

---

## 5. Project Features

### User Features

- User Registration
- User Login and Logout
- Secure Authentication
- Pickup Location Entry
- Drop-off Location Entry
- Ride Type Selection
- Ride Request
- Ride History
- Ride Cancellation
- User Profile Management

### System Features

- React-based user interface
- Express REST API
- Supabase PostgreSQL database
- Environment variable configuration
- Backend API integration
- User-specific ride management

---

## 6. Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Web page structure |
| CSS3 | Styling and layout |
| JavaScript | Application functionality |
| React.js | Frontend development |
| Vite | Frontend development server |
| Node.js | Backend runtime |
| Express.js | Backend API development |
| Supabase | Database and authentication |
| PostgreSQL | Relational database |
| Git | Version control |
| GitHub | Source code hosting |
| VS Code | Development environment |

---

## 7. Frontend Architecture and Technologies

The frontend is developed using React.js and Vite.

It provides the user interface through which users interact with the ride-booking system.

### Frontend Responsibilities

- Display login and registration pages.
- Collect pickup and drop-off information.
- Display available ride types.
- Send ride requests to the backend.
- Display ride history.
- Allow users to cancel requested rides.
- Communicate with backend APIs.

### Frontend Technologies

- React.js
- HTML5
- CSS3
- JavaScript
- Vite
- Supabase JavaScript Client

---

## 8. Backend Architecture and Technologies

The backend is developed using Node.js and Express.js.

It handles application logic and communication between the frontend and database.

### Backend Responsibilities

- Handle incoming API requests.
- Validate user requests.
- Verify authentication tokens.
- Process ride requests.
- Retrieve ride information.
- Handle ride cancellation.
- Communicate with Supabase.

### Backend Technologies

- Node.js
- Express.js
- JavaScript
- Supabase Client
- dotenv
- CORS

---

## 9. Supabase Database Integration

Supabase is used as the backend database and authentication platform.

It provides PostgreSQL database functionality and user authentication.

### Supabase Integration

1. Create a Supabase account.
2. Create a new Supabase project.
3. Open the SQL Editor.
4. Execute the database schema from `supabase/schema.sql`.
5. Enable Email authentication.
6. Configure Supabase URL and API keys.
7. Connect the frontend and backend to Supabase.

### Database Responsibilities

- Store user profile information.
- Store ride details.
- Manage ride status.
- Retrieve user-specific ride records.
- Support authenticated database operations.

---

## 10. Database Schema / Tables

The database uses PostgreSQL through Supabase.

The main tables in the starter project are:

### Table 1: profiles

Stores information about registered users.

| Column | Description |
|---|---|
| id | User ID linked to Supabase Auth |
| full_name | User's full name |
| role | User role (rider or driver) |
| created_at | Account creation timestamp |

### Table 2: rides

Stores ride-booking information.

| Column | Description |
|---|---|
| id | Unique ride ID |
| rider_id | User who requested the ride |
| pickup_location | Pickup location |
| dropoff_location | Destination |
| ride_type | Selected ride category |
| status | Current ride status |
| created_at | Ride creation timestamp |

**Note:** Confirm the exact column names and additional fields in `supabase/schema.sql` before submitting the final documentation.

---

## 11. Authentication and Authorization

Supabase Authentication is used to manage user accounts.

### Authentication Features

- User registration using email and password.
- User login.
- User logout.
- Authentication session management.
- Access token verification.

### Authorization

The application uses authenticated user sessions to protect user-specific operations.

Row Level Security (RLS) policies can restrict users to accessing and modifying only the records they are authorized to manage.

The backend should also verify authentication tokens before processing protected API requests.

---

## 12. API Endpoints and Documentation

The backend provides REST API endpoints for communication between the frontend and server.

The following table describes the expected application operations. Confirm the exact HTTP methods and route paths against your Express backend code.

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Check backend status |
| GET | `/api/rides` | Retrieve ride history |
| POST | `/api/rides` | Create a new ride |
| PATCH | `/api/rides/:id/cancel` | Cancel a requested ride |

### Example API Request

**Create Ride**

Method: POST

Endpoint: `/api/rides`

Example request body:

```json
{
  "pickup_location": "Chennai",
  "dropoff_location": "Airport",
  "ride_type": "Car"
}
```

Example response:

```json
{
  "message": "Ride requested successfully"
}
```

Actual request and response fields depend on the implemented backend.

---

## 13. AI Integration Details

**AI Integration Status: Not Implemented**

This project currently uses conventional web development technologies and does not include an AI-based feature.

Future versions may integrate AI technologies for:

- Intelligent route recommendations.
- Estimated arrival time prediction.
- Smart ride recommendations.
- Demand prediction.
- Customer support chatbot.

---

## 14. Project Folder Structure

```text
uber_clone_project/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── assets/
│   │
│   ├── index.html
│   ├── package.json
│   ├── .env.example
│   └── vite.config.js
│
├── backend/
│   ├── server.js
│   ├── routes/
│   ├── middleware/
│   ├── package.json
│   └── .env.example
│
├── supabase/
│   └── schema.sql
│
└── README.md
```

*Note: This is a representative structure. Update it to match your actual project folders and files.*

---

## 15. Installation and Setup Instructions

### Requirements

- Node.js 18 or later
- npm
- Visual Studio Code
- Supabase account
- Git

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Open the Project

```bash
cd uber_clone_project
```

### Step 3: Configure the Database

1. Open Supabase.
2. Create a new project.
3. Navigate to SQL Editor.
4. Copy the contents of `supabase/schema.sql`.
5. Execute the SQL script.

### Step 4: Install Backend Dependencies

```bash
cd backend
npm install
```

### Step 5: Start the Backend

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### Step 6: Install Frontend Dependencies

Open a second terminal:

```bash
cd frontend
npm install
```

### Step 7: Start the Frontend

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

### Step 8: Test the Application

1. Open the frontend URL.
2. Register a new account.
3. Log in using your email and password.
4. Enter pickup and drop-off locations.
5. Select a ride type.
6. Request a ride.
7. Check ride history.
8. Test ride cancellation.

---

## 16. Environment Variables Configuration

Environment variables are used to store configuration values securely.

### Frontend `.env`

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
VITE_API_URL=http://localhost:5000
```

### Backend `.env`

```env
PORT=5000
SUPABASE_URL=your_supabase_project_url
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key
```

**Security Note:**

- Never upload `.env` files to GitHub.
- Never expose the Supabase service role key in frontend code.
- Use only the public/anon key in the frontend.
- Add `.env` to `.gitignore`.

---

## 17. Application Screenshots

Add screenshots of your actual running application in this section.

### Login Page

![Login Page](screenshots/login.png)

### Registration Page

![Registration Page](screenshots/register.png)

### User Dashboard

![Dashboard](screenshots/dashboard.png)

### Ride Booking Page

![Ride Booking](screenshots/ride-booking.png)

### Ride History

![Ride History](screenshots/ride-history.png)

*Replace these image paths with screenshots captured from your application.*

---

## 18. Deployment Details

The project can be deployed using cloud hosting platforms.

| Component | Suggested Platform |
|---|---|
| Frontend | Vercel / Netlify |
| Backend | Render / Railway |
| Database | Supabase |
| Source Code | GitHub |

### Deployment Process

1. Upload the project to GitHub.
2. Connect the frontend repository to Vercel.
3. Configure frontend environment variables.
4. Deploy the frontend.
5. Deploy the backend using Render or Railway.
6. Configure backend environment variables.
7. Update the frontend API URL with the deployed backend URL.
8. Test authentication and ride-booking functionality.

**Deployment Status:** Update this section with your actual deployment URLs after deployment.

---

## 19. Future Enhancements

The following features can be added in future versions:

- Live driver location tracking.
- Google Maps integration.
- GPS-based pickup selection.
- Real-time ride status updates.
- Driver registration and dashboard.
- Online payment integration.
- Ride fare calculation.
- Estimated arrival time.
- Push notifications.
- AI-powered route recommendations.
- Rating and review system.
- Admin dashboard.

---

## 20. References and Documentation

The following resources were used for learning and development:

1. React Documentation – https://react.dev/
2. Vite Documentation – https://vite.dev/
3. Node.js Documentation – https://nodejs.org/docs/
4. Express.js Documentation – https://expressjs.com/
5. Supabase Documentation – https://supabase.com/docs
6. PostgreSQL Documentation – https://www.postgresql.org/docs/
7. MDN Web Docs – https://developer.mozilla.org/
8. GitHub Documentation – https://docs.github.com/

---

## 21. Conclusion

The Uber Clone project demonstrates the development of a full-stack ride-booking application using modern web technologies.

It provides practical experience in frontend development, backend API creation, database integration, authentication, and application deployment.

This project helps demonstrate how real-world ride-booking applications can be designed using React.js, Node.js, Express.js, and Supabase.

---

**Project Type:** Full Stack Web Application

**Frontend:** React.js + Vite

**Backend:** Node.js + Express.js

**Database:** Supabase PostgreSQL

**Authentication:** Supabase Auth

**Developed for:** Academic / Learning Purpose
