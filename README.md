# Personal Notes App

A simple MERN stack application that allows users to create and view personal notes.

---

## Features
- Add a note with title and description
- View all saved notes
- Simple and clean UI

---

## Technologies Used
- MongoDB
- Express.js
- React.js
- Node.js
- Bootstrap

---

## Project Structure

personal-notes-app/
│
├── backend/
│   ├── server.js
│   ├── models/
│   │   └── Note.js
│   ├── routes/
│   │   └── notes.js
│   ├── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.js
│   │   ├── components/
│   │   │   ├── AddNote.js
│   │   │   └── NotesList.js
│   │   ├── index.js
│   ├── package.json
│
└── README.md


## How to Run the Project

### Backend
cd backend
npm install
node server.js

### Frontend
cd frontend
npm install
npm start