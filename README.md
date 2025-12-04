# Healthcare Portal

A full-stack healthcare management portal built with React, Node.js, Express, and SQLite.

## Features

- 🏥 **Patient Dashboard** - Track wellness goals, vitals, and health metrics
- 📰 **Health News** - Latest updates on COVID-19, Seasonal Flu, and Mental Health
- 👤 **User Profile** - Manage personal information
- 💬 **Messaging System** - Secure communication
- 🏛️ **Wellness Council** - Connect with health experts
- 📊 **SQLite Database** - Lightweight, file-based database

## Tech Stack

### Frontend
- React 19
- React Router DOM
- Lucide React (Icons)
- Vite (Build tool)

### Backend
- Node.js
- Express.js
- SQLite3
- CORS

## Project Structure

```
HealthCare_Portal/
├── backend/
│   ├── config/
│   │   └── database.js          # SQLite connection
│   ├── server.js                # Express server
│   ├── init-database.js         # Database initialization
│   ├── init-db.sql              # SQL schema (reference)
│   ├── healthcare.db            # SQLite database file
│   └── package.json
|   |__ verify-appointnment.js
|   |___ verify-user.js
└── HealthCare_Portal/
    ├── src/
    │   ├── components/
    │   │   ├── layout/
    │   │   │   ├── Navbar.jsx
    │   │   │   └── Navbar.module.css
    │   │   ├── dashboard/
    │   │   │   ├── HealthNews.jsx
    │   │   │   └── WellnessWidget.jsx
    │   │   └── ui/
    │   ├── pages/
    │   │   ├── Home.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── Profile.jsx
    │   │   ├── WellnessCouncil.jsx
    │   │   ├── Messages.jsx
    │   │   ├── Login.jsx
    │   │   └── Register.jsx
    |   |   |__ BookAppointment.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── public/
    └── package.json
```

## Installation

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/student-jagat/HealthCareWellNess.git
   cd HealthCareWellNess
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Initialize Database**
   ```bash
   npm run init-db
   ```

4. **Install Frontend Dependencies**
   ```bash
   cd ../HealthCare_Portal
   npm install
   ```

## Running the Application

### Start Backend Server
```bash
cd backend
npm start
```
Backend will run on: `http://localhost:5001`

### Start Frontend Server
```bash
cd HealthCare_Portal
npm run dev
```
Frontend will run on: `http://localhost:5173`

## API Endpoints

### Health News
- `GET /api/news` - Fetch all health news
- `POST /api/news` - Add new health news (admin)

### Health Check
- `GET /api/health` - Server health status

## Database Schema

### health_news
- id (INTEGER, PRIMARY KEY)
- title (TEXT)
- icon_name (TEXT)
- color (TEXT)
- bg (TEXT)
- content (TEXT)
- created_at (DATETIME)
- updated_at (DATETIME)

### users
- id (INTEGER, PRIMARY KEY)
- username (TEXT, UNIQUE)
- email (TEXT, UNIQUE)
- password_hash (TEXT)
- full_name (TEXT)
- created_at (DATETIME)
- updated_at (DATETIME)

### appointments
- id (INTEGER, PRIMARY KEY)
- user_id (INTEGER, FOREIGN KEY)
- appointment_date (DATETIME)
- doctor_name (TEXT)
- department (TEXT)
- status (TEXT)
- notes (TEXT)
- created_at (DATETIME)
- updated_at (DATETIME)

## Features in Detail

### Navigation Bar
- Dashboard
- My Profile
- Wellness Council
- Messages
- Logout

### Homepage
- Welcome section
- Quick action cards (Health Overview, Appointments, Documents)
- Latest health information section

### Health News
- COVID-19 Updates
- Seasonal Flu Prevention
- Mental Health Awareness

## Development

### Backend Development
```bash
cd backend
npm run dev  # Uses nodemon for auto-restart
```

### Frontend Development
```bash
cd HealthCare_Portal
npm run dev  # Vite dev server with HMR
```

## Build for Production

### Frontend Build
```bash
cd HealthCare_Portal
npm run build
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the ISC License.

## Author

Student Jagat

## Acknowledgments

- React Team
- Express.js Team
- SQLite Team
- Lucide Icons
