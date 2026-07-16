Event Management Portal
A full-stack, premium MERN (MongoDB, Express, React, Node.js) web application that allows users to discover, organize, and RSVP for events. Built with a focus on modern design principles featuring glassmorphism and a beautiful user interface.

🌟 Features
For Attendees
Event Discovery: Browse all upcoming events on the beautiful landing page.
Event Details: View comprehensive information about an event including date, time, location, capacity, and organizer details.
RSVP & Ticketing: Seamlessly book tickets for an event.
Dashboard: A personalized area to view and manage all booked tickets.
For Organizers
Create Events: Post new events with titles, descriptions, categories, image URLs, and capacity limits.
Manage Events: Dedicated dashboard view to see all the events you have organized.
Technical & Security Features
JWT Authentication: Secure stateless login using JSON Web Tokens.
Password Hashing: Passwords are encrypted in the database using bcryptjs.
Protected Routes: Ensure only authenticated users can access the dashboard or book tickets, and only organizers can create events.
💻 Tech Stack
Frontend:

React (initialized via Vite for rapid development)
React Router v6 (for routing)
React Context API (for global auth state management)
Axios (for API communication with interceptors)
Vanilla CSS with Glassmorphism Design System
Backend:

Node.js & Express.js
MongoDB & Mongoose (ODM)
JSON Web Token (JWT)
bcryptjs
🚀 How to Run the Project
You will need two terminal windows to run both the backend server and the frontend client simultaneously.

Prerequisites
Node.js installed
MongoDB installed locally (running on mongodb://127.0.0.1:27017/event_portal by default)
1. Start the Backend Server
Open your first terminal and run:

bash

cd server
npm install
npm run dev
The backend server will start on http://localhost:5000.

2. Start the Frontend Application
Open your second terminal and run:

bash

cd client
npm install
npm run dev
The frontend Vite server will start. Open http://localhost:5173 (or the URL provided in the terminal) in your browser.

🎨 Design Philosophy
This project avoids generic UI frameworks in favor of a bespoke, premium Vanilla CSS implementation. Key design elements include:

Glassmorphism: Frosted glass panels used for cards, navbars, and forms.
Vibrant Typography: 'Outfit' font family imported via Google Fonts.
Micro-interactions: Smooth hover effects and transitions.
