https://next-todo-nn0dp69v6-iammahanlotfis-projects.vercel.app/signin

# 📝 Todo App with Authentication (Next.js)

A full‑stack **Todo Application** built with **Next.js** that includes user authentication, protected routes, and complete CRUD functionality for todos. This project is designed as a practical, real‑world example suitable for portfolios and learning purposes.

---

## 🚀 Features

### 🔐 Authentication

* User authentication with **NextAuth (Credentials Provider)**
* Secure login & logout
* JWT‑based sessions
* Protected pages and API routes

### 👤 User Management

* User registration
* Profile completion (additional user information)
* Fetch and display user profile data

### ✅ Todo Management

* Create new todos
* Update todo status (Todo / In Progress / Review / Done)
* Fetch todos from backend
* Categorize & filter todos by status
* Display todos dynamically in UI

### 🎨 UI & UX

* Clean and component‑based UI
* Reusable components (e.g. RadioButton)
* Toast notifications for actions (success / error)
* Conditional rendering based on authentication

---

## 🛠️ Tech Stack

* **Next.js**
* **React**
* **NextAuth** (Credentials Provider)
* **MongoDB + Mongoose**
* **JWT Authentication**
* **React Toastify**
* **CSS / Module Styling**

---

## ⚙️ Environment Variables

Create a `.env.local` file in the root of the project and add:

```env
MONGODB_URI=your_mongodb_connection_string
NEXTAUTH_SECRET=your_secret_key
NEXTAUTH_URL=http://localhost:3000
```

You can generate a secure secret using:

```bash
openssl rand -base64 32
```

---

## ▶️ Getting Started

### 1️⃣ Clone the repository

```bash
git clone https://github.com/your-username/your-repo-name.git
cd your-repo-name
```

### 2️⃣ Install dependencies

```bash
npm install
```

### 3️⃣ Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 🔒 Protected Routes & APIs

* Home page access is restricted to authenticated users
* API routes verify user session before processing requests
* Unauthorized access returns `401 Unauthorized`

---

## 📦 Deployment

This project **cannot be deployed on GitHub Pages** due to server‑side features.

### ✅ Recommended Deployment: **Vercel**

* Full support for Next.js
* API Routes & NextAuth compatible
* Easy environment variable setup

Steps:

1. Push project to GitHub
2. Import repository into **Vercel**
3. Add environment variables
4. Deploy 🎉

---

## 🧠 Learning Outcomes

* Implement authentication with NextAuth
* Secure API routes in Next.js
* Manage relational data (User → Todos)
* Build real‑world CRUD functionality
* Structure a scalable Next.js project

---

## 📌 Future Improvements

* Edit & delete todos
* Pagination & search
* User roles (admin / user)
* Dark mode
* Unit & integration tests

---

## 👨‍💻 Author

Built with ❤️ as a learning & portfolio project.

If you found this project helpful, feel free to ⭐ the repository!
