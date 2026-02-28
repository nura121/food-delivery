# Full-Stack Food Delivery Application

A modern, full-stack food delivery application built with Node.js, Express, Vanilla JS, HTML, CSS, and SQLite.

## Features

- **Frontend:** Responsive, modern design (2025 minimalist style).
- **Backend:** Node.js + Express REST API.
- **Database:** SQLite (SQL structure easily adaptable to PostgreSQL/MySQL, but works out-of-the-box).
- **Authentication:** JWT and bcrypt for secure login and registration.
- **Roles:** User and Admin roles. Admin can manage products and orders. You can use the dummy admin account `admin@example.com` with password `admin123`.

## Prerequisites

- Node.js installed on your machine.

## How to Run

1. Open a terminal and navigate to this folder:
   ```bash
   cd c:\Users\user\Desktop\бекенд\food-delivery
   ```

2. Install the necessary dependencies (Express, SQLite3, Bcrypt, JWT, etc.):
   ```bash
   npm install
   ```

3. Start the application:
   ```bash
   npm start
   ```

4. The server will start on `http://localhost:3000`.

5. Open your web browser and go to `http://localhost:3000` to interact with the application.

## Admin Access
There is an admin account created by default in up schema:
- **Email:** admin@example.com
- **Password:** admin123
Login with these credentials to access the Admin dashboard where you can see all users, and manage products and orders.
