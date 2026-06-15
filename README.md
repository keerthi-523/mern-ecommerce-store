# 🛍️ Full-Stack MERN E-Commerce Web Application

A lightweight, high-performance Full-Stack E-Commerce web application built using the MERN stack. It features secure user registration and login management, a real-time product catalog, dynamic cart management via React Context API, and an automated checkout workflow integrated with MongoDB.

---

## 🚀 Key Features

* **🔒 Secure User Authentication:** Implements JWT (JSON Web Tokens) for session authorization and BcryptJS for high-security password hashing.
* **🛒 Dynamic Cart System:** Allows users to add items, modify quantities, and remove products with real-time total price calculation.
* **📦 Local Database Storage:** Fully integrated with MongoDB Compass for instantaneous data read/write actions for users, products, and orders.
* **🔄 Protected Navigation Routes:** Conditional routing restricts app access—unauthenticated users only see Sign Up/Login options, while logged-in users unlock the storefront.
* **🛡️ Safe Network Ports:** Uses optimized network routing (Port `5050` for backend) to seamlessly bypass modern browser security policies like `net::ERR_UNSAFE_PORT`.

---

## 🛠️ Tech Stack

### Backend Architecture
* **Node.js & Express.js** - Robust RESTful API generation and server orchestration.
* **MongoDB & Mongoose** - Schema-driven Object Data Modeling (ODM) for database management.
* **Nodemon** - Hot-reloading server utility for efficient development.

### Frontend Architecture
* **React.js** - Component-driven declarative UI views.
* **Axios** - Promise-based HTTP client for efficient asynchronous backend API calling.
* **React Context API** - Centralized global state architecture for cart and user sessions.

---

## 📂 Repository Architecture

```text
📂 my-e-com
 ┣ 📂 middleware
 ┃ ┗ 📄 auth.js
 ┣ 📂 models
 ┃ ┣ 📄 Order.js
 ┃ ┣ 📄 Product.js
 ┃ ┗ 📄 User.js
 ┣ 📂 routes
 ┃ ┣ 📄 auth.js
 ┃ ┣ 📄 orders.js
 ┃ ┗ 📄 products.js
 ┣ 📄 server.js
 ┣ 📄 package.json
 ┗ 📂 frontend
   ┣ 📂 src
   ┃ ┣ 📂 components
   ┃ ┃ ┣ 📄 Login.js
   ┃ ┃ ┣ 📄 Register.js
   ┃ ┃ ┣ 📄 ProductList.js
   ┃ ┃ ┗ 📄 Checkout.js
   ┃ ┣ 📂 context
   ┃ ┃ ┗ 📄 CartContext.js
   ┃ ┣ 📄 App.js
   ┃ ┗ 📄 index.js
