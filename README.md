
# LOTUS SPA – Spa & Wellness Booking System

An elegant wellness management platform for seamless bookings and refined spa experiences.

## About the Project

LOTUS SPA is a full-stack web application developed to simplify spa and wellness appointment management. Customers can explore treatments, view therapists, register, log in, and book appointments through an elegant and user-friendly interface.

The system uses React for the frontend, Spring Boot for the backend, and MySQL for database management.

## Technologies Used

### Frontend
- React.js
- Vite
- HTML
- CSS
- JavaScript

### Backend
- Java 21
- Spring Boot
- Spring Data JPA
- Spring Security
- Maven

### Database
- MySQL

### Testing
- Postman

## Main Features

- User registration and login
- Browse spa treatments
- View therapist information
- Book spa appointments
- View customer bookings
- Appointment management
- Contact and enquiry messages
- Responsive and user-friendly interface
- MySQL database integration

## Project Structure

```text
LotusSpa_BMS/
│
├── spa-booking/          # Spring Boot Backend
│   ├── src/
│   ├── .mvn/
│   ├── pom.xml
│   ├── mvnw
│   └── mvnw.cmd
│
├── spa-frontend/         # React Frontend
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Requirements

Install the following software before running the project:

- Java Development Kit (JDK) 21
- Node.js and npm
- MySQL Server
- MySQL Workbench (optional)
- Git (optional)

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Neha-gaikwad29/LotusSpa_BMS.git
cd LotusSpa_BMS
```

### 2. Create the MySQL Database

Open MySQL Workbench or MySQL command line and execute:

```sql
CREATE DATABASE spa_booking_db;
```

### 3. Configure Database Credentials

The backend uses environment variables for database credentials.

Open PowerShell and set your MySQL credentials:

```powershell
$env:DB_USERNAME="root"
$env:DB_PASSWORD="your_mysql_password"
```

Replace `your_mysql_password` with your own MySQL password.

Keep these environment variables set in the same PowerShell terminal used to start the backend.

### 4. Run the Backend

Open a terminal and execute:

```powershell
cd spa-booking
.\mvnw.cmd spring-boot:run
```

Backend URL:

http://localhost:8080

### 5. Run the Frontend

Open another terminal and execute:

```bash
cd spa-frontend
npm install
npm run dev
```

Frontend URL:

http://localhost:5173

Open the frontend URL in your browser to use the application.

## Database Tables

The project uses MySQL database `spa_booking_db`.

Main database tables include:

- users
- customers
- treatments
- treatment_packages
- therapists
- therapist_schedules
- appointments
- payments
- reviews
- contact_messages

The application uses Spring Data JPA to manage database entities and tables.

## API Testing

Backend APIs can be tested using Postman.

Main API endpoints include:

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/treatments` | View treatments |
| GET | `/api/therapists` | View therapists |
| GET | `/api/customers` | View customers |
| GET | `/api/appointments` | View appointments |
| POST | `/api/appointments` | Create an appointment |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | User login |
| POST | `/api/contact-messages` | Submit a contact message |

## Developed By

**Neha Lahu Gaikwad**

**Project:** LOTUS SPA – Spa & Wellness Booking System

**Project Type:** On-the-Job Training (OJT)

---

Thank you for visiting LOTUS SPA!
