# ☕ Coffee Bar – Full Stack Landing Page

A complete **Full Stack Coffee Landing Page** project built with **React (Vite)** for the front-end and **Node.js / Express** for the back-end, connected to a **MongoDB database**.

The project combines modern UI design with a functional server-side API and database integration — allowing data storage, validation, and future scalability.

---

## 🚀 Features

### 🌐 Client (Front-End)
- Built with **React (Vite)** and **Material UI**
- Responsive layout for desktop and mobile
- Elegant coffee stain design and interactive background
- Popup signup modal form
- Clean and modular component structure

### ⚙️ Server (Back-End)
- **Express.js** REST API
- Handles registration form submissions
- Validates user data before saving
- Modular structure with routes, services, and models
- Prepared for future expansion (authentication, admin panel, etc.)

### 🗄️ Database (MongoDB)
- Stores user signup data (name, email, preferences, etc.)
- Uses **Mongoose** for schema definition and validation

---

## 🧩 Technologies Used

| Layer | Technologies |
|-------|---------------|
| **Front-End** | React (Vite), Material UI, JSX |
| **Back-End** | Node.js, Express.js |
| **Database** | MongoDB + Mongoose |
| **Tools** | Axios, Nodemon, dotenv |
| **Version Control** | Git + GitHub |

---


## 📂 Project Structure

vite-project/
├── server/
│ ├── index.js # Express server entry
│ ├── config.js # Database connection (MongoDB URI)
│ ├── models.js # Mongoose models
│ ├── routes/ # API endpoints
│ ├── package.json
│
├── src/
│ ├── assets/ # Coffee images & stains
│ ├── components/ # Reusable components (SignupForm)
│ ├── pages/ # LandingPage, Success
│ ├── App.jsx
│ └── main.jsx
│
├── package.json # Frontend dependencies
├── vite.config.js
└── .gitignore


---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/shuli-h/Coffee-Bar-.git

```

---

### 2️⃣ Install Dependencies

npm install          # Install Front-End dependencies
cd server
npm install          # Install Back-End dependencies

---

### 3️⃣ Set Up Environment Variables

Create a .env file inside the /server folder and add:
MONGO_URI=your_mongodb_connection_string
PORT=5000


--- 

### 4️⃣ Run the Project 
# Run Front-End
npm run dev

# Run Back-End (Express)
cd server
npm start

---

## ✨ Author

Shuli Hatuka
