
# Car Repair Booking System

A web-based platform for booking car repair and maintenance services.

## Project Technologies
- HTML
- CSS
- JavaScript
- Supabase (customer login and bookings database)
- LocalStorage (selected service and confirmation page)

## Team Members
- Justina R Cruz: Homepage and UI Design
- Dipith SM: Service Selection
- Pradnya Bahubali Janaj: Booking System
- Ganesh Goutham M: Booking Management and Integration

## Features
- Sign up, log in and log out
- Browse car repair services
- Select repair services
- Book appointments
- Generate booking confirmations
- View previous bookings (each customer sees only their own)

## How to Run
1. Open the project folder in VS Code.
2. Install the Live Server extension.
3. Right-click `index.html` and choose **Open with Live Server**.

An internet connection is needed for login and bookings.

## Database Security
Row Level Security is enabled on the `bookings` table, so logged-in
customers can only view and create their own bookings.
