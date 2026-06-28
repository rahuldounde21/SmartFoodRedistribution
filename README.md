# Smart Food Redistribution System

A full-stack application built with React, Node.js, Express, MongoDB, and Tailwind CSS. The system connects Donors, Volunteers, and NGOs with role-based authentication, food request workflows, and location mapping.

## Project Structure 
 
- `backend/` - Express API, authentication, role-based routes, MongoDB models
- `frontend/` - React application with role-based dashboards and Leaflet map integration

## Features

- Donor registration/login and food upload
- Volunteer verification workflow for pending food donations
- NGO claim workflow for verified donations
- JWT authentication with role-based access control
- Map visualization of donation locations using Leaflet
- Responsive UI built with Tailwind CSS

## Setup Instructions

### 1. Install Dependencies

Open two terminals.

#### Backend
```bash
cd C:\Users\Rohit\SmartFoodRedistribution\backend
npm install
```

#### Frontend
```bash
cd C:\Users\Rohit\SmartFoodRedistribution\frontend
npm install
```

### 2. Configure Environment

#### Backend
Create a `.env` file in `backend/` using `.env.example`:

```env
MONGO_URI=mongodb://localhost:27017/smart-food-redistribution
JWT_SECRET=replace_with_a_strong_secret
PORT=5000
```

#### Frontend
Create a `.env` file in `frontend/` using `.env.example`:

```env
VITE_API_URL=http://localhost:5000/api
```

### 3. Start MongoDB

If MongoDB is installed locally, start the service with your usual command. For example:

```bash
mongod --dbpath "C:\path\to\data\db"
```

### 4. Run the Backend

```bash
cd C:\Users\Rohit\SmartFoodRedistribution\backend
npm run dev
```

### 5. Run the Frontend

```bash
cd C:\Users\Rohit\SmartFoodRedistribution\frontend
npm run dev
```

### 6. Access the App

Open `http://localhost:5173` in your browser.

## MongoDB Models

### User
- `name`
- `email`
- `password`
- `role` (`donor`, `volunteer`, `ngo`)

### Food
- `foodName`
- `quantity`
- `expiry`
- `location` (`address`, `latitude`, `longitude`)
- `donorId`
- `status` (`Pending`, `Verified`, `Completed`)
- `verifiedBy`
- `claimedBy`

## Notes

- Use the Donor portal to upload food requests with location coordinates.
- Volunteers can verify pending food and change its status to `Verified`.
- NGOs can claim verified food items and set them to `Completed`.

Enjoy building and extending the Smart Food Redistribution System!
