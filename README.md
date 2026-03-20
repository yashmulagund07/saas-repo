# SaaS Billing System

A web application for managing SaaS subscriptions, recurring payments, plan upgrades, invoice generation, and revenue analytics...

## Tech Stack

- **Frontend**: React.js with Vite
- **Backend**: Node.js with Express.js

## Features

- User subscriptions management
- Recurring payments processing
- Plan upgrades
- Invoice generation
- Revenue analytics dashboard

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm

### Installation

1. Clone the repository
2. Install dependencies for both client and server:

   ```bash
   cd client
   npm install

   cd ../server
   npm install
   ```

### Running the Application

1. Start the backend server:

   ```bash
   cd server
   npm start
   ```

   The server will run on http://localhost:5000

2. Start the frontend:

   ```bash
   cd client
   npm run dev
   ```

   The app will be available at http://localhost:5173

### API Endpoints

- GET /api/users - Get all users
- GET /api/subscriptions - Get all subscriptions
- POST /api/subscriptions - Create a new subscription
- PUT /api/subscriptions/:id - Update a subscription
- GET /api/payments - Get all payments
- POST /api/payments - Create a new payment
- GET /api/invoices - Get all invoices
- GET /api/analytics - Get revenue analytics

## Project Structure

```
ysaas/
├── client/          # React frontend
├── server/          # Node.js backend
└── .github/         # GitHub configuration
```