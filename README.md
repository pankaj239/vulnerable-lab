# <div align="center">⚡ VulnPress</div>

<div align="center">

### 🔥 Modern Intentionally Vulnerable Web Application

<br>

<img src="https://img.shields.io/badge/Node.js-Backend-2563eb?style=for-the-badge">
<img src="https://img.shields.io/badge/Express.js-Framework-7c3aed?style=for-the-badge">
<img src="https://img.shields.io/badge/SQLite-Database-0f172a?style=for-the-badge">
<img src="https://img.shields.io/badge/EJS-Templating-2563eb?style=for-the-badge">
<img src="https://img.shields.io/badge/Cybersecurity-Learning-red?style=for-the-badge">

</div>

---

# 🚀 About The Project

**VulnPress** is a modern intentionally vulnerable web application created for:

* Cybersecurity learning
* Web vulnerability practice
* Node.js authentication learning
* Secure coding awareness
* Penetration testing practice

The project simulates real-world vulnerabilities in a safe local environment.

This application was built using:

* Node.js
* Express.js
* SQLite
* EJS
* Modern Cyber UI

---

# 🎯 Features

## ✅ Authentication System

* User Registration
* User Login
* Session Authentication
* Password Hashing
* Logout System

---

## ✅ Modern Dashboard

* Cyberpunk UI
* Sidebar Navigation
* Responsive Design
* Create Posts
* View Posts
* Vulnerability Navigation

---

## ✅ Vulnerability Labs

| Vulnerability         | Status | Route                    |
| --------------------- | ------ | ------------------------ |
| SQL Injection         | ✅      | `/lab/sqli`              |
| Stored XSS            | ✅      | Dashboard Posts          |
| Reflected XSS         | ✅      | `/lab/xss`               |
| IDOR                  | ✅      | `/lab/idor/user/:id`     |
| Broken Authentication | ✅      | `/lab/broken-auth/admin` |

---

# 🛠️ Tech Stack

| Technology      | Purpose            |
| --------------- | ------------------ |
| Node.js         | Backend Runtime    |
| Express.js      | Web Framework      |
| SQLite          | Database           |
| EJS             | Templating Engine  |
| bcryptjs        | Password Hashing   |
| express-session | Session Management |
| HTML/CSS        | Frontend           |
| JavaScript      | Client Logic       |

---

# 📁 Current Project Structure

```txt
VULNERABLE-LAB/
│
├── database/
│   ├── app.db
│   └── db.js
│
├── node_modules/
│
├── public/
│   └── style.css
│
├── views/
│   ├── broken-auth.ejs
│   ├── dashboard.ejs
│   ├── idor-user.ejs
│   ├── index.ejs
│   ├── login.ejs
│   ├── register.ejs
│   └── vulnerable-search.ejs
│
├── .gitignore
├── package-lock.json
├── package.json
├── README.md
└── server.js
```

---

# ⚠️ Vulnerabilities Included

## 1️⃣ SQL Injection

Unsafe SQL queries are intentionally implemented for learning purposes.

### Example Payload

```sql
' OR 1=1 --
```

---

## 2️⃣ Stored XSS

Posts render raw HTML intentionally.

### Example Payload

```html
<script>alert('XSS')</script>
```

---

## 3️⃣ Reflected XSS

User input is reflected directly into the page.

### Example Payload

```html
<script>alert('Reflected XSS')</script>
```

---

## 4️⃣ IDOR

Users can access other user profiles using IDs.

### Example

```txt
/lab/idor/user/2
```

---

## 5️⃣ Broken Authentication

Weak authentication and authorization implementations:

* Weak session secret
* Missing authorization checks
* No rate limiting
* Weak password policy

---

# ⚡ Installation Guide

## Clone Repository

```bash
git clone https://github.com/yourusername/vulnerable-lab.git
```

---

## Open Project

```bash
cd vulnerable-lab
```

---

## Install Dependencies

```bash
npm install
```

---

## Start Development Server

```bash
npm run dev
```

---

# 🌐 Run Application

Open in browser:

```txt
http://localhost:3000
```

---

# 🧪 Testing Vulnerabilities

## SQL Injection Lab

```txt
http://localhost:3000/lab/sqli
```

Payload:

```sql
' OR 1=1 --
```

---

## Reflected XSS Lab

```txt
http://localhost:3000/lab/xss
```

Payload:

```html
<script>alert('XSS')</script>
```

---

## IDOR Lab

```txt
http://localhost:3000/lab/idor/user/1
```

Change:

```txt
1 → 2
```

---

## Broken Authentication

```txt
http://localhost:3000/lab/broken-auth/admin
```

Accessible without admin validation.

---

# 🎨 UI Highlights

* Dark Cyber Theme
* Gradient Styling
* Responsive Layout
* Modern Dashboard
* Hacker Style Interface
* Terminal Inspired Hero Section

---

# 📚 Learning Objectives

This project helps learners understand:

* Web Security Fundamentals
* Secure Coding Practices
* Authentication Systems
* Session Management
* Web Exploitation Techniques
* Express.js Development
* SQLite Operations

---

# 🚧 Future Improvements

Planned future labs:

* CSRF
* File Upload Vulnerabilities
* JWT Authentication Issues
* Open Redirect
* Command Injection
* Docker Support
* Admin Monitoring Panel
* Vulnerability Difficulty Levels

---

# ⚠️ Important Notice

This application is intentionally vulnerable.

## DO NOT:

* Deploy publicly
* Host on production servers
* Expose to internet traffic

## USE ONLY FOR:

* Local testing
* Cybersecurity learning
* Practice labs
* Educational demonstrations

---

# 👨‍💻 Developer

<div align="center">

## DexDel

Modern Web Development & Cybersecurity Projects

</div>

---

# ⭐ Support

If you like this project:

* ⭐ Star the repository
* 🍴 Fork the project
* 🛠️ Improve the labs
* 🚀 Contribute features

---

# 🔥 Final Note

VulnPress was created to combine:

* Modern Node.js development
* Cybersecurity learning
* Real vulnerability practice
* Practical authentication systems
* Attractive UI/UX

into one complete learning platform.

---

<div align="center">

## ⚡ Built By DexDel ⚡

</div>
