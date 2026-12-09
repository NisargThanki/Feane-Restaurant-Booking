# Feane 🍽️ – Restaurant Table Booking & Meal Pre-Ordering System

A full-stack restaurant reservation system with separate **customer** and **admin** apps. Customers book a table in advance and pre-order their meal; admins manage tables, menus, bookings and orders.

## Features

**Customer app**
- Sign up and sign in
- Book a table in advance
- Choose meals before the booking is confirmed (pre-ordering is required)
- Cart and order history

**Admin app**
- Dashboard for bookings and orders
- Assign and reassign tables, and update booking status
- Add, edit and remove menu items and categories
- Manage users and order status

**Booking rules**
- The same table can't be assigned to two customers at once
- All bookings, orders and menu data are stored in MySQL

## Tech stack

- **Frontend:** React.js (two separate apps), reusable components, Tailwind CSS
- **Backend:** PHP REST endpoints
- **Database:** MySQL (managed with phpMyAdmin)

## Project structure

```text
├── user_/              # Customer React app
│   └── project-1/      # PHP backend endpoints
├── addmin/             # Admin React app
└── database.sql        # MySQL schema and sample menu/table data
```

## Run it locally

1. Install XAMPP (Apache + MySQL).
2. Import `database.sql` into MySQL (demo admin: admin@example.com / admin123) with phpMyAdmin.
3. Copy `user_/project-1/` into XAMPP's `htdocs` folder.
4. In both `user_/` and `addmin/`, create a `.env` file from `.env.example`, then run:

```bash
npm install
npm start
```

## Notes

Built in 2022 as a learning project to understand reservations, table allocation, menu management and admin workflows end to end.
