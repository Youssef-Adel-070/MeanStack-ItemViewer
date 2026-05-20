# MEAN Stack Item Viewer

A simple MEAN stack web application that displays products fetched from a MongoDB database.

## Technologies Used

- Angular
- Node.js
- Express.js
- MongoDB

## Features

- Fetch products from MongoDB
- Display products in responsive cards
- REST API integration
- Clean and organized architecture

## Project Structure

/itemViewer-frontend → Angular application  
/itemViewer-backend → Express.js & MongoDB API

## Installation

### Backend

```bash
cd itemViewer-backend
npm install
npm run dev
```

### Frontend

```bash
cd itemViewer-frontend
npm install
ng serve
```

## Environment Variables

Create a `.env` file inside `itemViewer-backend`:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/itemsDB
```