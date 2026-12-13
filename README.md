# FoodXpress

FoodXpress is a full stack restaurant web app. Visitors can look at the menu of Senegalese dishes, create an account, put dishes in a cart and send an order. The admin can add and delete dishes and read the messages sent from the contact form.

It started as my HTML, CSS and JavaScript midterm project and was rebuilt with React, Node.js and a database for the final project.

Live website: https://webdev-final-project-seven.vercel.app/
Backend API: https://webdev-final-project-zehn.onrender.com/



## Features

- Home, Menu, Chef, Reviews and Contact pages, with a navbar that highlights the current page.
- Register and login (authentication). Passwords are hashed and the login is kept with a token.
- Two roles (authorization): a normal user and an admin. A user can order and see only his own orders. Only the admin can open the Admin page, add or delete dishes, and read the contact messages. The server checks the role, not only the page.
- The menu comes from the database.
- A cart that stays in the browser. The user must be logged in to checkout. The server finds the prices itself, so the prices cannot be changed from the browser.
- A My orders page with the history of the orders.
- A contact form with validation. The messages are saved in the database.
- Responsive design for phones.

## Technologies

- Frontend: React (with Vite), React Router, plain CSS
- Backend: Node.js and Express
- Database: PostgreSQL on the web, and a SQLite file on my computer
- ORM: Sequelize
- Login: JSON Web Tokens (jsonwebtoken) and bcryptjs
- Deployment: Vercel for the frontend, Render for the backend and the database

## Project structure

client/ is the React app. src/pages has one file for each page. src/App.jsx has the cart and the logged in user. src/api.js is the small function used to call the backend.

server/ is the backend. models.js has the database tables (User, Dish, Order, Message). auth.js has the login token and the user/admin checks. index.js has all the routes.


## Main routes of the API

- POST /api/register and POST /api/login
- GET /api/dishes (everybody), POST /api/dishes and DELETE /api/dishes/:id (admin only)
- POST /api/orders and GET /api/orders (logged in users, own orders only)
- POST /api/messages (everybody), GET /api/messages (admin only)


