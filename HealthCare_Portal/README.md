# Healthcare Portal

A comprehensive healthcare portal application designed for patients and healthcare providers, featuring secure authentication, dashboard analytics, and HIPAA-compliant data handling.

```
├── src/
│   ├── components/           # Reusable Components
│   │   ├── ui/               # Basic UI elements (Buttons, Inputs, Cards)
│   │   ├── dashboard/        # Dashboard specific widgets
│   │   ├── layout/           # Navbar, Footer, Sidebar
│   ├── pages/                # Application Pages (Routing)
│   │   ├── Dashboard.jsx
│   │   ├── Provider.jsx
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   └── Home.jsx
│   ├── lib/                  # Utilities & Configuration
│   ├── styles/               # Global styles & variables
│   ├── App.jsx               # Main App Component (Routes)
│   └── main.jsx              # Entry Point
├── backend/                  # Backend API (Express)
│   ├── config/               # Database configuration
│   ├── controllers/          # Route controllers
│   ├── models/               # Database models (Schemas)
│   ├── routes/               # API Routes
│   ├── middleware/           # Auth & Error handling middleware
│   └── server.js             # Server entry point
├── public/                   # Static assets
├── README.md                 # Project Documentation
└── package.json              # Dependencies
```

## 🗄️ Database Structure (Proposed)

The application will use a **NoSQL Database** (e.g., MongoDB) to store flexible healthcare data.

### Collections

1.  **Users**
    *   `_id`: ObjectId
    *   `email`: String
    *   `passwordHash`: String
    *   `role`: Enum ('patient', 'provider')
    *   `profile`: Object (Name, Age, etc.)

2.  **HealthLogs**
    *   `_id`: ObjectId
    *   `userId`: ObjectId (Ref: Users)
    *   `date`: Date
    *   `steps`: Number
    *   `sleepHours`: Number
    *   `activeMinutes`: Number
    *   `waterIntake`: Number

3.  **Appointments**
    *   `_id`: ObjectId
    *   `patientId`: ObjectId (Ref: Users)
    *   `providerId`: ObjectId (Ref: Users)
    *   `date`: Date
    *   `status`: Enum ('scheduled', 'completed', 'cancelled')

## 🔌 Backend API Structure

Built with **Node.js & Express**.

*   `POST /api/auth/register` - Register new user
*   `POST /api/auth/login` - User login
*   `GET /api/dashboard/:userId` - Fetch patient dashboard data
*   `GET /api/provider/patients` - Fetch list of patients (Provider only)

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
