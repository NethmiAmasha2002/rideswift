# 🚗 RideSwift - Ride Booking Application

A full-stack ride booking application built with **Spring Boot** (backend) and **React** (frontend).

---

## 📁 Project Structure

```
ride-booking/
├── backend/          # Spring Boot REST API
│   └── src/main/java/com/nextgen/ridebooking/
│       ├── controller/   # REST endpoints
│       ├── service/      # Business logic
│       ├── model/        # JPA entities (Driver, Booking)
│       ├── repository/   # Spring Data JPA repositories
│       └── dto/          # Request/Response DTOs
└── frontend/         # React application
    └── src/
        ├── pages/        # DriversPage, BookingPage, BookingsListPage
        └── api.js        # Axios API client
```

---

## 🔧 Backend Setup (Spring Boot)

### Prerequisites
- Java 17+
- Maven 3.6+

### Run with H2 (in-memory — default, no setup needed)

```bash
cd backend
mvn spring-boot:run
```

Backend starts at `http://localhost:8080`

H2 Console: `http://localhost:8080/h2-console`  
(JDBC URL: `jdbc:h2:mem:ridebookingdb`, username: `sa`, no password)

### Switch to MySQL (optional)

1. Create a MySQL database: `CREATE DATABASE ridebooking;`
2. In `src/main/resources/application.properties`, comment out the H2 block and uncomment the MySQL block, then update your credentials.

---

## 🎨 Frontend Setup (React)

### Prerequisites
- Node.js 16+
- npm

### Run

```bash
cd frontend
npm install
npm start
```

Frontend starts at `http://localhost:3000`

---

## 🌐 API Reference

### Drivers

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/drivers` | Get all drivers |
| GET | `/api/drivers/available` | Get available drivers only |
| GET | `/api/drivers/{id}` | Get driver by ID |
| POST | `/api/drivers` | Add a new driver |
| PATCH | `/api/drivers/{id}/availability` | Update availability status |
| DELETE | `/api/drivers/{id}` | Delete a driver |

### Bookings

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/bookings` | Create a booking (auto-assigns driver) |
| GET | `/api/bookings` | Get all bookings |
| GET | `/api/bookings/{id}` | Get booking by ID |
| PATCH | `/api/bookings/{id}/status` | Update booking status |

---

## 📋 API Examples

### Create a Booking
```http
POST /api/bookings
Content-Type: application/json

{
  "riderName": "Pranavan S",
  "pickupLocation": "Colombo Fort",
  "dropoffLocation": "Kandy City"
}
```

### Response
```json
{
  "bookingId": 1,
  "riderName": "Pranavan S",
  "pickupLocation": "Colombo Fort",
  "dropoffLocation": "Kandy City",
  "status": "CONFIRMED",
  "estimatedFare": 162.50,
  "createdAt": "2025-06-05 14:30:00",
  "assignedDriver": {
    "id": 1,
    "name": "Arun Kumar",
    "vehicleType": "Sedan",
    "vehicleNumber": "TN-01-AB-1234",
    "phone": "+94 77 123 4567",
    "rating": "4.8"
  }
}
```

### Update Driver Availability
```http
PATCH /api/drivers/1/availability
Content-Type: application/json

{ "status": "OFFLINE" }
```

### Update Booking Status
```http
PATCH /api/bookings/1/status
Content-Type: application/json

{ "status": "COMPLETED" }
```

---

## ✅ Features

- **Driver Management**: Add, view, and toggle availability of drivers
- **Smart Booking**: Auto-assigns the first available driver on booking
- **Status Flow**: Bookings progress: CONFIRMED → IN_PROGRESS → COMPLETED/CANCELLED
- **Driver Freeing**: When a booking is completed/cancelled, the driver is automatically set back to AVAILABLE
- **Seed Data**: 5 drivers pre-loaded on startup for easy demo
- **Validation**: Input validation with clear error messages
- **CORS**: Configured for local development

---

## 🏗️ Design Decisions

1. **H2 by default** - Zero-config for demo; MySQL config is ready to uncomment
2. **Auto-assignment** - First available driver is assigned (real-world would use geolocation)
3. **Fare simulation** - Base fare + random distance factor for realism in demo
4. **Transaction safety** - `@Transactional` ensures driver status and booking are saved atomically
5. **DTOs** - Separate request/response DTOs keep the API contract clean and prevent entity exposure
