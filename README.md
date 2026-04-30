# Home Solution Backend API

This project is a Node.js/Express backend for the Home Solution application, using MySQL as the database and Swagger for API documentation.

## Features
- Modular folder structure (controllers, routes, models, config)
- MySQL database integration
- Swagger (OpenAPI) documentation

## Getting Started

### Prerequisites
- Node.js (v16+ recommended)
- MySQL server

### Setup
1. Install dependencies:
   ```bash
   npm install
   ```
2. Configure your database connection in `config/db.js`.
3. Start the server:
   ```bash
   npm start
   ```
4. Access Swagger docs at `http://localhost:3000/api-docs`

## Folder Structure
- `controllers/` - API logic
- `routes/` - Route definitions
- `models/` - Database models
- `config/` - Configuration files
- `swagger/` - Swagger setup
- `app.js` - Main Express app
- `server.js` - Entry point

---
Replace placeholders as needed for your project specifics.
