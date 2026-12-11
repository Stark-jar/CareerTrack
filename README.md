# CareerTrack – Job & Career Management Platform

CareerTrack is a full-stack web application designed to help users manage their job search journey in one place. It allows users to create an account, track job applications, monitor application statuses, and manage their career activities through a centralized dashboard.

## 🚀 Features

- **User Authentication:** Secure user registration and login using JWT authentication.
- **Password Security:** Password encryption using BCrypt.
- **Forgot & Reset Password:** Reset passwords through email verification links.
- **Dashboard:** View job application statistics and status distribution.
- **Job Application Management:** Add, view, update, and delete job applications.
- **Application Tracking:** Track application statuses such as Applied, Interview, Rejected, and Selected.
- **User Management:** Manage user profile information.
- **Secure APIs:** Protected REST APIs using Spring Security and JWT.

## 🛠️ Technologies Used

### Backend
- Java
- Spring Boot
- Spring Security
- Spring Data JPA
- Hibernate
- REST APIs
- Maven
- JWT Authentication

### Frontend
- React.js
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

### Database
- MySQL

## 📂 Project Structure

```text
CareerTrack/
│
├── backend/
│   ├── src/
│   │   ├── main/
│   │   │   ├── java/
│   │   │   └── resources/
│   │   └── test/
│   └── pom.xml
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
│
└── README.md
```

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Stark-jar/CareerTrack.git
cd CareerTrack
```

### 2. Backend Setup

Configure the following environment variables before starting the backend:

```text
DB_USERNAME=your_mysql_username
DB_PASSWORD=your_mysql_password
JWT_SECRET=your_secure_jwt_secret
MAIL_USERNAME=your_email
MAIL_PASSWORD=your_email_app_password
```

Make sure MySQL is running and create the database:

```sql
CREATE DATABASE careertrack;
```

Navigate to the backend folder:

```bash
cd backend
```

Run the Spring Boot application:

```bash
.\mvnw spring-boot:run
```

Backend runs at:

`http://localhost:8080`

### 3. Frontend Setup

Open another terminal and navigate to the frontend folder:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm run dev
```

Frontend runs at:

`http://localhost:5173`

## 🔐 Security

- JWT-based authentication.
- BCrypt password hashing.
- Protected backend endpoints.
- Sensitive credentials managed through environment variables.
- Stateless authentication using Spring Security.

## 👨‍💻 Developer

**Abhishek Choulager**

- GitHub: [Stark-jar](https://github.com/Stark-jar)
- Project Repository: [CareerTrack](https://github.com/Stark-jar/CareerTrack)

---

⭐ If you find this project interesting, feel free to explore the repository!
