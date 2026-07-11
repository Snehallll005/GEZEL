# GEZEL

GEZEL is a full-stack collaboration platform designed to help students and developers discover project ideas, showcase their work, and find teammates whose skills complement the requirements of a project.

The platform combines project discovery with a skill-based matching engine to make team formation more structured and effective.

---

## Overview

Finding the right teammates is one of the biggest challenges faced by students during hackathons, academic projects, and portfolio development.

GEZEL solves this by allowing users to:

- Create a developer profile
- Publish project ideas
- Define required roles and technical skills
- Discover public projects
- Find compatible collaborators
- Receive skill-based project recommendations
- Build stronger project teams

---

## Current Status

GEZEL is currently under active development.

### Completed

- User registration
- User login
- JWT-based authentication backend
- Password hashing and secure authentication flow
- MongoDB database integration
- Project data model
- Project creation API
- Project discovery API
- Skill-based matching engine
- Frontend landing page
- Frontend registration flow
- Frontend login flow
- API integration between React and Express

### In Progress

- Dashboard integration
- Project cards and filtering
- Project detail page
- Collaboration request workflow
- Matching result visualization

---

## Core Features

### Authentication

Users can securely register and log in using JWT-based authentication.

### Project Showcase

Developers can publish detailed projects containing:

- Project title and tagline
- Description
- Technology stack
- Category
- Difficulty level
- Required roles
- Required skills
- Current and maximum team size
- Collaboration status
- GitHub and live project links
- Hackathon information
- Project development status

### Skill-Based Matching

GEZEL includes a custom matching engine that evaluates compatibility using:

- User skills
- Project technology stack
- Required project skills
- Required development roles
- Project need-map
- Skill overlap
- Missing skills

The matching engine is implemented without depending entirely on an external AI API.

### Collaboration-Focused Project Model

Projects can specify requirements across areas such as:

- UI/UX
- Frontend development
- Backend development
- Database design
- AI and machine learning
- Testing
- Deployment
- Documentation
- Presentation

---

## Technology Stack

### Frontend

- React.js
- Vite
- React Router
- Axios
- JavaScript
- CSS
- Tailwind CSS integration in progress

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Tokens
- bcrypt
- REST APIs

### Development Tools

- Git
- GitHub
- Visual Studio Code
- Postman
- MongoDB Atlas

---

## Project Structure

```text
GEZEL/
│
├── client/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── .env.example
│   └── package.json
│
├── .gitignore
└── README.md