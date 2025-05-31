# Recipe Book App

A modern, full-stack Recipe Book application where food enthusiasts can explore and manage recipes with ease. With features like dynamic top recipes, user authentication, a liking system, and personalized dashboards, this app makes cooking fun and social.

---

## Live Links

- Live Site: https://your-recipebook.netlify.app
- Client Repo: https://github.com/yourusername/recipe-book-client
- Server Repo: https://github.com/yourusername/recipe-book-server

---

## Features

- Secure Firebase Authentication (Email/Password and Google login)
- Users can Add, Edit, Delete, and View their own recipes
- All Recipes page to explore recipes from other users
- Top 6 Recipes dynamically shown on the homepage based on like count
- Users can like other users’ recipes (but not their own)
- Responsive design with Dark/Light Mode
- Filter recipes by Cuisine Type
- Custom 404 page with themed design
- Smooth interactions using:
  - Lottie-react
  - React Awesome Reveal
  - React Tooltip

---


---

## Tech Stack

### Frontend

- React, React Router DOM, Tailwind CSS, DaisyUI
- Firebase Authentication
- Lottie-react, React Awesome Reveal, React Tooltip

### Backend

- Node.js, Express.js
- MongoDB and Mongoose
- Hosted on Vercel

---


---

## Main Pages & Features

### Home Page

- Banner/Slider
- Top 6 recipes by like count
- See All Recipes button
- 2 extra static sections
- Light/Dark theme toggle

### Login/Register

- Firebase Email/Password and Google Authentication
- Password validation (min 6 characters, uppercase, lowercase)
- Toast/SweetAlert notifications (no default alerts)

### Add Recipe (Private Route)

- Form includes title, image, ingredients, instructions, cuisine, time, categories
- Like count starts at 0
- Success feedback via SweetAlert
- Redirect to All Recipes page

### All Recipes

- 4-column layout of all users’ recipes
- Filter by Cuisine Type (dropdown)
- View Details button (private route)

### Recipe Details (Private Route)

- Full recipe details
- Like button
- Message showing "{likeCount} people interested in this recipe"
- Users cannot like their own recipes

### My Recipes (Private Route)

- View only user’s added recipes
- Update via modal with pre-filled form
- Delete removes from UI and database

### 404 Page

- Custom, food-themed
- Does not include navbar or footer

---

## Challenges Implemented

- Top Recipes fetched using MongoDB sort and limit
- Like button does not allow liking own recipe
- Like functionality with multiple likes allowed
- Theme toggle with persistence
- Fully functional private routes (no redirect to login on reload)
- No default alerts or placeholder text
- Fully deployed frontend and backend with Firebase domain setup

---

## Deployment

- Client hosted on Netlify or Firebase Hosting
- Server hosted on Vercel
- Firebase authentication domain properly configured

---

## Author

Created by [Nurul Alam](https://github.com/yourusername)




