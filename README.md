# Parking Lot Management System

A full-stack, interview-ready **Parking Lot Management System** built with React, Node.js/Express, and MongoDB Atlas. 

It tracks real-time slot availability for multiple vehicle categories (Bike, Car, Truck), automates entry ticket generation with unique slot codes (e.g. C-1, B-3), and computes parking fees on checkout based on staying duration.

---

## Project Highlights
* **MongoDB Atlas Integration**: Replaces traditional SQL schemas with dynamic queries, indexes, and sequential ID tracking via a MongoDB Atomic Counter collection.
* **Premium Glassmorphic Design**: Clean UI styling featuring a high-contrast dark theme, animated progress metrics, receipt/ticket overlays, and interactive cards.
* **Secure Fares Engine**: Fares are calculated strictly on the backend to prevent client tampering. Staying durations are rounded up to the nearest whole hour.
* **Validation & Error Handling**: Strict validations prevent double parking of active plates, enforce proper plate syntax, and return centralized JSON errors.

---

## Folder Architecture

```
parking-lot-system/
├── client/                      # React Frontend (Vite)
│   ├── src/
│   │   ├── components/          # Dashboard sub-views (Navbar, forms, tables)
│   │   ├── context/             # Global Context state provider
│   │   ├── services/            # Axios HTTP client configuration
│   │   ├── styles/              # Design tokens and custom glassmorphic styling
│   │   └── App.jsx              # Main view manager
├── server/                      # Node.js Express Backend
│   ├── config/                  # Mongoose Database configuration
│   ├── constants/               # Configurable slot limits and fare rules
│   ├── controllers/             # Express Route controller handlers
│   ├── middlewares/             # Input validator check & centralized error handler
│   ├── models/                  # Ticket and Counter Mongoose collections
│   ├── routes/                  # REST route controllers
│   ├── services/                # Database query business logic services
│   └── server.js                # App entry port
├── postman_collection.json      # Postman API verification profiles
├── package.json                 # Root script runner for concurrent dev tasks
└── README.md
```

---

## Business & Pricing Rules
* **Slots Limits**:
  * **Bike**: 5 Slots (`B-1` to `B-5`)
  * **Car**: 5 Slots (`C-1` to `C-5`)
  * **Truck**: 2 Slots (`T-1` to `T-2`)
* **Charges Matrix**:
  * Up to 3 hours: **₹30**
  * More than 3 and up to 6 hours: **₹85**
  * More than 6 hours: **₹120**
  * *All times are rounded up to whole hours (e.g. 1.2 hours stays count as 2 hours).*

---

## API Contract Specification

### 1. Get Slot Availability
* **Method**: `GET`
* **Path**: `/api/slots`
* **Response (200 OK)**:
```json
{
  "bike": { "total": 5, "available": 3 },
  "car": { "total": 5, "available": 2 },
  "truck": { "total": 2, "available": 0 }
}
```

### 2. Park Vehicle
* **Method**: `POST`
* **Path**: `/api/park`
* **Request Body**:
```json
{
  "vehicleNumber": "KA01AB1234",
  "vehicleType": "car"
}
```
* **Response (201 Created)**:
```json
{
  "success": true,
  "ticket": {
    "ticketId": "TKT-1001",
    "vehicleNumber": "KA01AB1234",
    "vehicleType": "car",
    "entryTime": "2026-07-07T10:30:00.000Z",
    "slotNumber": "C-1"
  }
}
```

### 3. Exit Vehicle & Calculate Fare
* **Method**: `POST`
* **Path**: `/api/exit`
* **Request Body**: *(Accepts ticketId OR vehicleNumber)*
```json
{
  "ticketId": "TKT-1001"
}
```
* **Response (200 OK)**:
```json
{
  "success": true,
  "receipt": {
    "ticketId": "TKT-1001",
    "vehicleNumber": "KA01AB1234",
    "entryTime": "2026-07-07T10:30:00.000Z",
    "exitTime": "2026-07-07T14:45:00.000Z",
    "durationHours": 5,
    "amount": 85
  }
}
```

### 4. Fetch Parked Vehicles
* **Method**: `GET`
* **Path**: `/api/parked`
* **Response (200 OK)**:
```json
[
  {
    "ticketId": "TKT-1001",
    "vehicleNumber": "KA01AB1234",
    "vehicleType": "car",
    "entryTime": "2026-07-07T10:30:00.000Z",
    "slotNumber": "C-1"
  }
]
```

---

## Installation & Setup Guide

### 1. Prerequisites
* Install [Node.js](https://nodejs.org/) (version 18+)
* A MongoDB Atlas Cluster URL or local MongoDB instance.

### 2. Database Environment Setup
1. In the `server/` directory, open the `.env` file.
2. Replace `MONGODB_URI` with your actual MongoDB Atlas connection string:
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.olflibh.mongodb.net/parking_lot?appName=Cluster0
   ```
3. *(Ensure you replace `<db_password>` with your database user password).*

### 3. Run the Application
You can run the entire workspace concurrently from the root directory:
1. **Install all packages** (runs npm install for both server and client):
   ```bash
   npm run install-all
   ```
2. **Start Dev Servers**:
   ```bash
   npm run dev
   ```
3. Open your browser and navigate to: [http://localhost:5173/](http://localhost:5173/)

---

## Testing & Verification
We have included a Postman Collection configuration file: `postman_collection.json`.
1. Open Postman.
2. Click **Import** and select the [postman_collection.json](postman_collection.json) file.
3. You can test each endpoint sequentially:
   - Verify slots are 5/5/2 at start.
   - Park a vehicle.
   - Verify slot availability decreases.
   - Attempt parking same vehicle number (returns 400 Bad Request).
   - Checkout vehicle and verify fare calculations are correctly computed based on stay hours.

---

## Future Scope of Improvements
* **Automated QR Ticket Scanning**: Scanning a QR code ticket on checkout to trigger exit logic.
* **Online Payment Gateway**: Integration of payment gateways to collect parking fees digitally.
* **Advanced Analytics Dashboard**: Graphical representations of hourly peak hours, daily earnings, and average staying times.
* **Role-Based Access Control**: Admin dashboards to manage pricing slabs, slot limits, and parking attendant accounts.
