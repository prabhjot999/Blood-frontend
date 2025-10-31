# Backend API Integration Guide

## Overview
This document provides a comprehensive guide for integrating the frontend with backend APIs. All components are built with React functional components and include placeholder data for development.

---

## 📋 Table of Contents
1. [Donor APIs](#donor-apis)
2. [Blood Drive APIs](#blood-drive-apis)
3. [Blood Request APIs](#blood-request-apis)
4. [Statistics APIs](#statistics-apis)
5. [Authentication APIs](#authentication-apis)
6. [Implementation Examples](#implementation-examples)

---

## 🩸 Donor APIs

### 1. Register Donor
**Endpoint:** `POST /api/donors/register`

**File Location:** `/frontend/src/components/DonorRegistrationModal.js` (Line ~75)

**Request Body:**
```json
{
  "name": "John Smith",
  "bloodGroup": "O+",
  "city": "New York",
  "phone": "+1-555-0101"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Donor registered successfully",
  "donor": {
    "id": 1,
    "name": "John Smith",
    "bloodGroup": "O+",
    "city": "New York",
    "phone": "+1-555-0101",
    "registeredDate": "2025-10-17T10:30:00Z"
  }
}
```

**Error Response (400):**
```json
{
  "success": false,
  "message": "Validation failed",
  "errors": {
    "phone": "Phone number already registered"
  }
}
```

---

### 2. Get All Donors
**Endpoint:** `GET /api/donors`

**Query Parameters:**
- `status` (optional): "active" | "all"
- `bloodGroup` (optional): "A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"
- `city` (optional): string
- `limit` (optional): number
- `page` (optional): number

**Example:** `GET /api/donors?status=active&bloodGroup=O+&city=New%20York&limit=10`

**Success Response (200):**
```json
{
  "success": true,
  "donors": [
    {
      "id": 1,
      "name": "John Smith",
      "bloodGroup": "O+",
      "city": "New York",
      "phone": "+1-555-0101",
      "lastDonation": "2025-08-15",
      "totalDonations": 12,
      "isAvailable": true,
      "registeredDate": "2023-01-10"
    }
  ],
  "pagination": {
    "currentPage": 1,
    "totalPages": 5,
    "totalDonors": 50
  }
}
```

**Where to Use:** `RegisterDonor.js`, `Home.js` (for displaying recent donors)

---

### 3. Get Donor by ID
**Endpoint:** `GET /api/donors/:id`

**Success Response (200):**
```json
{
  "success": true,
  "donor": {
    "id": 1,
    "name": "John Smith",
    "bloodGroup": "O+",
    "city": "New York",
    "phone": "+1-555-0101",
    "email": "john@example.com",
    "lastDonation": "2025-08-15",
    "totalDonations": 12,
    "isAvailable": true,
    "registeredDate": "2023-01-10",
    "donationHistory": [
      {
        "date": "2025-08-15",
        "location": "City Hospital",
        "units": 1
      }
    ]
  }
}
```

**Where to Use:** `Profile.js`

---

## 🏥 Blood Drive APIs

### 1. Get All Drives
**Endpoint:** `GET /api/drives`

**File Location:** `/frontend/src/pages/Home.js` (Line ~30)

**Query Parameters:**
- `status` (optional): "upcoming" | "completed" | "all"
- `limit` (optional): number
- `city` (optional): string

**Example:** `GET /api/drives?status=upcoming&limit=3`

**Success Response (200):**
```json
{
  "success": true,
  "drives": [
    {
      "id": 1,
      "title": "Community Center Drive",
      "date": "2025-10-25",
      "dateFormatted": "October 25, 2025",
      "time": "9:00 AM - 4:00 PM",
      "location": "Downtown Community Center",
      "address": "123 Main Street, New York, NY 10001",
      "slotsAvailable": 45,
      "totalSlots": 50,
      "organizer": "Red Cross",
      "contactPhone": "+1-555-0200",
      "description": "Join us for our monthly community blood drive."
    }
  ]
}
```

**Placeholder Data:** `/frontend/src/data/placeholderData.js` - `placeholderDrives`

**Where to Use:** `Home.js`, `UpcomingDrives.js`

---

### 2. Register for Drive
**Endpoint:** `POST /api/drives/:id/register`

**Request Body:**
```json
{
  "donorId": 1,
  "name": "John Smith",
  "phone": "+1-555-0101",
  "email": "john@example.com"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Successfully registered for drive",
  "registration": {
    "id": 1,
    "driveId": 1,
    "donorId": 1,
    "registrationDate": "2025-10-17T10:30:00Z"
  }
}
```

**Where to Use:** Could be integrated into `DonorRegistrationModal.js` or `UpcomingDrives.js`

---

## 🚨 Blood Request APIs

### 1. Create Blood Request
**Endpoint:** `POST /api/requests`

**Request Body:**
```json
{
  "bloodGroup": "O-",
  "units": 3,
  "urgency": "Critical",
  "hospital": "City General Hospital",
  "city": "Chicago",
  "contactName": "Dr. Sarah Williams",
  "contactPhone": "+1-555-0300",
  "description": "Urgent requirement for emergency surgery patient"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Blood request created successfully",
  "request": {
    "id": 1,
    "bloodGroup": "O-",
    "units": 3,
    "urgency": "Critical",
    "hospital": "City General Hospital",
    "status": "active",
    "postedDate": "2025-10-17T10:30:00Z"
  }
}
```

**Where to Use:** `RequestBlood.js`

---

### 2. Get All Requests
**Endpoint:** `GET /api/requests`

**Query Parameters:**
- `status` (optional): "active" | "fulfilled" | "expired"
- `bloodGroup` (optional): blood type
- `urgency` (optional): "Critical" | "High" | "Medium"
- `city` (optional): string

**Success Response (200):**
```json
{
  "success": true,
  "requests": [
    {
      "id": 1,
      "bloodGroup": "O-",
      "units": 3,
      "urgency": "Critical",
      "hospital": "City General Hospital",
      "city": "Chicago",
      "contactName": "Dr. Sarah Williams",
      "contactPhone": "+1-555-0300",
      "postedDate": "2025-10-16",
      "expiryDate": "2025-10-18",
      "status": "active"
    }
  ]
}
```

**Placeholder Data:** `/frontend/src/data/placeholderData.js` - `placeholderRequests`

**Where to Use:** `Alerts.js`, `Home.js`

---

## 📊 Statistics APIs

### 1. Get Overall Statistics
**Endpoint:** `GET /api/stats`

**File Location:** `/frontend/src/pages/Home.js` (Line ~20)

**Success Response (200):**
```json
{
  "success": true,
  "stats": {
    "totalDonors": 2347,
    "activeDonors": 1856,
    "livesSaved": 5239,
    "totalDrives": 156,
    "upcomingDrives": 12,
    "completedDrives": 144,
    "totalDonations": 8432,
    "unitsCollected": 15678,
    "emergencyRequests": 8,
    "fulfilledRequests": 234,
    "registeredHospitals": 45,
    "cities": 28
  }
}
```

**Placeholder Data:** `/frontend/src/data/placeholderData.js` - `placeholderStats`

**Where to Use:** `Home.js` (stats section)

---

## 🔐 Authentication APIs

### 1. User Login
**Endpoint:** `POST /api/auth/login`

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password123"
}
```

**Success Response (200):**
```json
{
  "success": true,
  "message": "Login successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Smith",
    "email": "user@example.com",
    "role": "donor"
  }
}
```

---

### 2. User Registration
**Endpoint:** `POST /api/auth/register`

**Request Body:**
```json
{
  "name": "John Smith",
  "email": "user@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```

**Success Response (201):**
```json
{
  "success": true,
  "message": "Registration successful",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": 1,
    "name": "John Smith",
    "email": "user@example.com"
  }
}
```

---

## 💻 Implementation Examples

### Example 1: Fetching Upcoming Drives with useEffect

```javascript
import React, { useState, useEffect } from 'react';

export default function Home() {
  const [drives, setDrives] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch upcoming drives from backend
    const fetchDrives = async () => {
      try {
        const response = await fetch('/api/drives?status=upcoming&limit=3');
        const data = await response.json();
        
        if (data.success) {
          setDrives(data.drives);
        } else {
          throw new Error(data.message);
        }
      } catch (err) {
        console.error('Error fetching drives:', err);
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchDrives();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {drives.map(drive => (
        <div key={drive.id}>{drive.title}</div>
      ))}
    </div>
  );
}
```

---

### Example 2: Submitting Form with Error Handling

```javascript
const handleSubmit = async (e) => {
  e.preventDefault();
  setIsSubmitting(true);

  try {
    const response = await fetch('/api/donors/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        // Add auth token if needed
        // 'Authorization': `Bearer ${token}`
      },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (response.ok) {
      // Success
      console.log('Registration successful:', data);
      setSuccess(true);
    } else {
      // Handle validation errors
      if (data.errors) {
        setErrors(data.errors);
      }
      throw new Error(data.message);
    }
  } catch (error) {
    console.error('Error:', error);
    setError(error.message);
  } finally {
    setIsSubmitting(false);
  }
};
```

---

### Example 3: Using React Query (Recommended)

```javascript
import { useQuery } from '@tanstack/react-query';

const fetchDonors = async () => {
  const response = await fetch('/api/donors?status=active');
  if (!response.ok) {
    throw new Error('Network response was not ok');
  }
  return response.json();
};

export default function RegisterDonor() {
  const { data, isLoading, error } = useQuery({
    queryKey: ['donors'],
    queryFn: fetchDonors
  });

  if (isLoading) return <div>Loading...</div>;
  if (error) return <div>Error: {error.message}</div>;

  return (
    <div>
      {data.donors.map(donor => (
        <div key={donor.id}>{donor.name}</div>
      ))}
    </div>
  );
}
```

---

## 📁 File Structure

```
frontend/src/
├── components/
│   ├── DonorRegistrationModal.js  ← POST /api/donors/register (Line 75)
│   ├── Header.js                  ← All functional components
│   └── Footer.js                  ← Functional component
├── pages/
│   ├── Home.js                    ← GET /api/stats, GET /api/drives
│   ├── RegisterDonor.js           ← GET /api/donors
│   ├── UpcomingDrives.js          ← GET /api/drives
│   ├── Alerts.js                  ← GET /api/requests
│   ├── Profile.js                 ← GET /api/donors/:id
│   └── RequestBlood.js            ← POST /api/requests
├── data/
│   └── placeholderData.js         ← All placeholder data with API comments
└── App.js                         ← Main routing
```

---

## 🚀 Quick Integration Checklist

- [ ] Replace placeholder data imports with API calls
- [ ] Add loading states for all async operations
- [ ] Implement error handling for all API calls
- [ ] Add authentication tokens to protected endpoints
- [ ] Implement pagination for list views
- [ ] Add toast notifications for success/error messages
- [ ] Set up environment variables for API base URL
- [ ] Add request/response interceptors for error handling
- [ ] Implement caching strategy (React Query recommended)
- [ ] Add retry logic for failed requests

---

## 🔧 Environment Variables

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_BASE_URL=http://localhost:5000
REACT_APP_API_TIMEOUT=10000
```

Usage:
```javascript
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:5000';
const response = await fetch(`${API_BASE_URL}/api/donors/register`, {...});
```

---

## 📝 Notes

1. **All components use React Functional Components** - No class components
2. **Placeholder data** is available in `/frontend/src/data/placeholderData.js`
3. **API comments** are included in all relevant files with TODO markers
4. **Error handling** is implemented in the modal component as an example
5. **Form validation** is done on the frontend before API calls
6. **Mobile-first responsive design** with Tailwind CSS
7. **Framer Motion animations** on all interactive elements

---

## 🤝 Support

For questions about backend integration, refer to:
- Backend API documentation
- `placeholderData.js` for expected data structures
- Component files for TODO comments marking integration points

---

**Last Updated:** October 17, 2025
