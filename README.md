# 🐾 PetCare & Adoption Platform - [Live website](https://petadoptionandcareplatform.vercel.app)

A full-stack web application designed to make pet adoption easier and more organized. Users can browse available pets, register and log in, submit adoption applications, and track their application status. Administrators can manage pets and review adoption applications through an admin dashboard.

## 🌐 Overview

PetCare & Adoption Platform provides a simple digital platform connecting people looking to adopt pets with available animals.

The application includes:

- 🐶 Browse available pets
- 🏠 View detailed pet information
- ❤️ Submit adoption applications
- 👤 User registration and login
- 📋 Track personal adoption applications
- 🔐 Secure user and admin authentication
- 🛠️ Admin dashboard for managing pets
- 📊 Admin application management
- 📷 Pet image uploads
- 🐾 Adoption status management

## ✨ Features

### 👤 User Features

- Create a user account
- Login securely
- Browse available pets
- View pet details
- Apply for adoption
- View submitted adoption applications
- Track application status
- Logout securely

### 🔐 Admin Features

- Admin login
- Add new pets
- Update pet information
- Delete pets
- View all adoption applications
- Approve or reject applications
- Automatically mark an approved pet as adopted

### 🐾 Pet Management

Each pet can contain:

- Name
- Species
- Breed
- Age
- Gender
- Location
- Description
- Vaccination status
- Adoption status
- Image

Adoption statuses include:

`Available` · `Pending` · `Adopted`

## 🛠️ Tech Stack

### Frontend

- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- Axios
- React Hooks

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Multer
- CORS
- dotenv

### Tools & Services

- Git
- GitHub
- VS Code
- MongoDB Atlas
- Postman

## 🏗️ Project Structure

```text
Pet-Adoption-And-Care-Platform/
│
├── pet-care-adoption/
│   └── client/
│       ├── public/
│       └── src/
│           ├── components/
│           ├── pages/
│           ├── App.jsx
│           ├── App.css
│           ├── index.css
│           └── main.jsx
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   ├── package.json
│   └── package-lock.json
│
└── .gitignore
```

## 🔑 Authentication

The application uses JWT-based authentication.

### User Authentication

Users can:

1. Register an account
2. Log in
3. Receive an authentication token
4. Submit adoption applications
5. View their applications

### Admin Authentication

Administrators have protected access to the admin dashboard and can manage pets and adoption applications.

Passwords are securely hashed using `bcryptjs`.

## 🔗 API Endpoints

### Pets

```text
GET    /api/pets
GET    /api/pets/:id
POST   /api/pets
PUT    /api/pets/:id
DELETE /api/pets/:id
```

### Users

```text
POST /api/users/register
POST /api/users/login
```

### Adoption

```text
POST /api/adoptions
GET  /api/adoptions/my-applications
GET  /api/adoptions
PUT  /api/adoptions/:id/status
```

### Admin

```text
POST /api/admin/login
```

## 💻 Running the Project Locally

### 1. Clone the repository

```bash
git clone https://github.com/Manisha-jha23/Pet-Adoption-And-Care-Platform.git
cd Pet-Adoption-And-Care-Platform
```

### 2. Install backend dependencies

```bash
cd server
npm install
```

### 3. Create backend environment variables

Create:

```text
server/.env
```

Add:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
PORT=5000
```

Do **not** commit `.env` to GitHub.

### 4. Start the backend

```bash
npm run dev
```

The backend will run at:

```text
http://localhost:5000
```

### 5. Install frontend dependencies

Open another terminal:

```bash
cd pet-care-adoption/client
npm install
```

### 6. Start the frontend

```bash
npm run dev
```

The frontend will run at:

```text
http://localhost:5173
```

## 🔒 Environment Variables

The backend requires:

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret used for JWT authentication |
| `PORT` | Backend server port |

Never upload real credentials, database connection strings, or JWT secrets to GitHub.

## 🚀 Deployment

The application can be deployed using:

- **Frontend:** Vercel
- **Backend:** Render
- **Database:** MongoDB Atlas

Before deployment, frontend API URLs should be configured using environment variables instead of hard-coded localhost URLs.

## 📌 Future Improvements

- ☁️ Cloud-based image storage
- 🔔 Email notifications for adoption status updates
- ❤️ Pet favorites/wishlist
- 🔎 Advanced pet search and filtering
- 📱 Improved mobile experience
- 💬 Pet-care discussion/community section
- 📊 Advanced admin analytics
- 🔐 Role-based access improvements

## 👩‍💻 Author

**Manisha Jha**

Computer Science & Engineering (Data Science)

GitHub: [Manisha-jha23](https://github.com/Manisha-jha23)

## 📄 License

This project is developed for educational and portfolio purposes.
