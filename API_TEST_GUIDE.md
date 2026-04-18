# 📘 Student API – Test Guide (Postman)

Base URL: `http://localhost:3000`

---

## 1. GET /api/students — Retrieve All Students

| Field  | Value |
|--------|-------|
| Method | `GET` |
| URL    | `http://localhost:3000/api/students` |

**Optional query filters:**
- `?course=Computer` — filter by course keyword
- `?yearLevel=2` — filter by year level
- `?minAge=20&maxAge=22` — age range

**Expected Response (200)**
```json
{
  "success": true,
  "count": 10,
  "data": [
    {
      "id": 1,
      "firstName": "Juan",
      "lastName": "Dela Cruz",
      "age": 20,
      "course": "Bachelor of Science in Computer Science",
      "email": "juan.delacruz@school.edu",
      "yearLevel": 2,
      "gpa": "1.50",
      "createdAt": "2025-01-01T00:00:00.000Z",
      "updatedAt": "2025-01-01T00:00:00.000Z"
    }
    // ... 9 more
  ]
}
```

---

## 2. GET /api/students/:id — Retrieve One Student

| Field  | Value |
|--------|-------|
| Method | `GET` |
| URL    | `http://localhost:3000/api/students/1` |

**Expected Response (200)**
```json
{
  "success": true,
  "data": {
    "id": 1,
    "firstName": "Juan",
    "lastName": "Dela Cruz",
    "age": 20,
    "course": "Bachelor of Science in Computer Science",
    "email": "juan.delacruz@school.edu",
    "yearLevel": 2,
    "gpa": "1.50"
  }
}
```

**Not Found Response (404)**
```json
{ "success": false, "message": "Student with id 99 not found." }
```

---

## 3. POST /api/students — Create a New Student

| Field        | Value |
|--------------|-------|
| Method       | `POST` |
| URL          | `http://localhost:3000/api/students` |
| Content-Type | `application/json` |

**Request Body**
```json
{
  "firstName": "Jose",
  "lastName": "Rizal",
  "age": 25,
  "course": "Bachelor of Science in Computer Science",
  "email": "jose.rizal@school.edu",
  "yearLevel": 4,
  "gpa": 1.00
}
```

**Expected Response (201)**
```json
{
  "success": true,
  "message": "Student created successfully.",
  "data": {
    "id": 11,
    "firstName": "Jose",
    "lastName": "Rizal",
    "age": 25,
    "course": "Bachelor of Science in Computer Science",
    "email": "jose.rizal@school.edu",
    "yearLevel": 4,
    "gpa": "1.00"
  }
}
```

**Validation Error (400)**
```json
{ "success": false, "message": "Required fields: firstName, lastName, age, course, email" }
```

---

## 4. PUT /api/students/:id — Full Update

| Field        | Value |
|--------------|-------|
| Method       | `PUT` |
| URL          | `http://localhost:3000/api/students/1` |
| Content-Type | `application/json` |

**Request Body** *(all fields required)*
```json
{
  "firstName": "Juan",
  "lastName": "Dela Cruz",
  "age": 21,
  "course": "Bachelor of Science in Information Technology",
  "email": "juan.delacruz@school.edu",
  "yearLevel": 3,
  "gpa": 1.25
}
```

**Expected Response (200)**
```json
{
  "success": true,
  "message": "Student updated successfully.",
  "data": { "id": 1, "firstName": "Juan", "age": 21, ... }
}
```

---

## 5. PATCH /api/students/:id — Partial Update

| Field        | Value |
|--------------|-------|
| Method       | `PATCH` |
| URL          | `http://localhost:3000/api/students/1` |
| Content-Type | `application/json` |

**Request Body** *(only fields to update)*
```json
{
  "gpa": 1.00,
  "yearLevel": 3
}
```

**Expected Response (200)**
```json
{
  "success": true,
  "message": "Student partially updated.",
  "data": { "id": 1, "gpa": "1.00", "yearLevel": 3, ... }
}
```

---

## 6. DELETE /api/students/:id — Delete a Student

| Field  | Value |
|--------|-------|
| Method | `DELETE` |
| URL    | `http://localhost:3000/api/students/1` |

**Expected Response (200)**
```json
{
  "success": true,
  "message": "Student with id 1 deleted successfully.",
  "data": { "id": 1, "firstName": "Juan", ... }
}
```

**Not Found (404)**
```json
{ "success": false, "message": "Student with id 1 not found." }
```

---

## HTTP Status Code Reference

| Code | Meaning |
|------|---------|
| 200  | OK – Request successful |
| 201  | Created – New record inserted |
| 400  | Bad Request – Missing/invalid fields |
| 404  | Not Found – Record doesn't exist |
| 409  | Conflict – Duplicate email |
| 500  | Server Error – Unexpected issue |
