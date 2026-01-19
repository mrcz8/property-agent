# Testing Guide

## Prerequisites

- Node.js (v16 or higher)
- npm

## Setup

```bash
npm install
npm run dev
```

- **Frontend (Browser)**: http://localhost:5173
- **Backend API**: http://localhost:3000

---

## Sample Data

Use the following sample property agents for testing:

### Sample Agent 1
```json
{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@realestate.com",
    "mobileNumber": "+1-555-123-4567"
}
```

### Sample Agent 2
```json
{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@properties.com",
    "mobileNumber": "+1-555-987-6543"
}
```

### Sample Agent 3
```json
{
    "firstName": "Michael",
    "lastName": "Johnson",
    "email": "m.johnson@homefinders.com",
    "mobileNumber": "+1-555-456-7890"
}
```

### Sample Agent 4
```json
{
    "firstName": "Sarah",
    "lastName": "Williams",
    "email": "sarah.w@luxuryrentals.com",
    "mobileNumber": "+1-555-321-0987"
}
```

### Sample Agent 5
```json
{
    "firstName": "David",
    "lastName": "Brown",
    "email": "david.brown@cityapartments.com",
    "mobileNumber": "+1-555-654-3210"
}
```

### Sample Update Data
```json
{
    "firstName": "Jonathan",
    "lastName": "Doe-Smith",
    "email": "jonathan.doesmith@newemail.com",
    "mobileNumber": "+1-555-111-2222"
}
```

### Partial Update Data
```json
{
    "firstName": "Johnny"
}
```

```json
{
    "email": "updated.email@example.com",
    "mobileNumber": "+1-555-999-8888"
}
```

---

## API Endpoints Testing

### 1. Health Check

```bash
curl http://localhost:3000/health
```

**Expected Response:**
```json
{
    "status": "OK",
    "timestamp": "2024-01-01T00:00:00.000Z"
}
```

---

### 2. Create Property Agent (POST)

```bash
curl -X POST http://localhost:3000/api/property-agents \
    -H "Content-Type: application/json" \
    -d "{\"firstName\":\"John\",\"lastName\":\"Doe\",\"email\":\"john.doe@example.com\",\"mobileNumber\":\"+1-555-123-4567\"}"
```

**Expected Response (201 Created):**
```json
{
    "success": true,
    "data": {
        "id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com",
        "mobileNumber": "+1-555-123-4567",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "message": "Property agent created successfully"
}
```

> **Note:** Save the `id` from the response for subsequent tests.

---

### 3. Get All Property Agents (GET)

```bash
curl http://localhost:3000/api/property-agents
```

**Expected Response (200 OK):**
```json
{
    "success": true,
    "data": [
        {
            "id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
            "firstName": "John",
            "lastName": "Doe",
            "email": "john.doe@example.com",
            "mobileNumber": "+1-555-123-4567",
            "createdAt": "2024-01-01T00:00:00.000Z",
            "updatedAt": "2024-01-01T00:00:00.000Z"
        }
    ]
}
```

---

### 4. Get Property Agent by ID (GET)

```bash
curl http://localhost:3000/api/property-agents/{id}
```

Replace `{id}` with the actual UUID from the create response.

**Expected Response (200 OK):**
```json
{
    "success": true,
    "data": {
        "id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        "firstName": "John",
        "lastName": "Doe",
        "email": "john.doe@example.com",
        "mobileNumber": "+1-555-123-4567",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
    }
}
```

---

### 5. Update Property Agent (PUT)

```bash
curl -X PUT http://localhost:3000/api/property-agents/{id} \
    -H "Content-Type: application/json" \
    -d "{\"firstName\":\"Jane\",\"lastName\":\"Smith\"}"
```

**Expected Response (200 OK):**
```json
{
    "success": true,
    "data": {
        "id": "xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx",
        "firstName": "Jane",
        "lastName": "Smith",
        "email": "john.doe@example.com",
        "mobileNumber": "+1-555-123-4567",
        "createdAt": "2024-01-01T00:00:00.000Z",
        "updatedAt": "2024-01-01T00:00:00.000Z"
    },
    "message": "Property agent updated successfully"
}
```

---

### 6. Delete Property Agent (DELETE)

```bash
curl -X DELETE http://localhost:3000/api/property-agents/{id}
```

**Expected Response (200 OK):**
```json
{
    "success": true,
    "message": "Property agent deleted successfully"
}
```

---

## Error Scenarios Testing

### Validation Error (Missing Fields)

```bash
curl -X POST http://localhost:3000/api/property-agents \
    -H "Content-Type: application/json" \
    -d "{\"firstName\":\"John\"}"
```

**Expected Response (400 Bad Request):**
```json
{
    "success": false,
    "message": "Validation failed",
    "errors": [
        "lastName is required",
        "email is required",
        "mobileNumber is required"
    ]
}
```

---

### Invalid Email Format

```bash
curl -X POST http://localhost:3000/api/property-agents \
    -H "Content-Type: application/json" \
    -d "{\"firstName\":\"John\",\"lastName\":\"Doe\",\"email\":\"invalid-email\",\"mobileNumber\":\"+1-555-1234\"}"
```

**Expected Response (400 Bad Request):**
```json
{
    "success": false,
    "message": "Validation failed",
    "errors": ["email format is invalid"]
}
```

---

### Duplicate Email

```bash
# Create first agent
curl -X POST http://localhost:3000/api/property-agents \
    -H "Content-Type: application/json" \
    -d "{\"firstName\":\"John\",\"lastName\":\"Doe\",\"email\":\"duplicate@example.com\",\"mobileNumber\":\"+1-555-1234\"}"

# Try to create another with same email
curl -X POST http://localhost:3000/api/property-agents \
    -H "Content-Type: application/json" \
    -d "{\"firstName\":\"Jane\",\"lastName\":\"Smith\",\"email\":\"duplicate@example.com\",\"mobileNumber\":\"+1-555-5678\"}"
```

**Expected Response (409 Conflict):**
```json
{
    "success": false,
    "message": "A property agent with this email already exists"
}
```

---

### Not Found

```bash
curl http://localhost:3000/api/property-agents/non-existent-id
```

**Expected Response (404 Not Found):**
```json
{
    "success": false,
    "message": "Property agent with id 'non-existent-id' not found"
}
```

---

## Testing Tools

### Using Postman

1. Import the following endpoints:
   - `GET http://localhost:3000/api/property-agents`
   - `GET http://localhost:3000/api/property-agents/:id`
   - `POST http://localhost:3000/api/property-agents`
   - `PUT http://localhost:3000/api/property-agents/:id`
   - `DELETE http://localhost:3000/api/property-agents/:id`

2. Set header `Content-Type: application/json` for POST/PUT requests

3. Use raw JSON body for POST/PUT requests

### Using VS Code REST Client Extension

Create a file `test.http`:

```http
### Health Check
GET http://localhost:3000/health

### Create Property Agent
POST http://localhost:3000/api/property-agents
Content-Type: application/json

{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "mobileNumber": "+1-555-1234"
}

### Get All Property Agents
GET http://localhost:3000/api/property-agents

### Get Property Agent by ID
GET http://localhost:3000/api/property-agents/{{id}}

### Update Property Agent
PUT http://localhost:3000/api/property-agents/{{id}}
Content-Type: application/json

{
    "firstName": "Jane"
}

### Delete Property Agent
DELETE http://localhost:3000/api/property-agents/{{id}}
```

---

## Test Checklist

| Test Case | Method | Expected Status |
|-----------|--------|-----------------|
| Health check | GET /health | 200 OK |
| Create valid agent | POST | 201 Created |
| Create with missing fields | POST | 400 Bad Request |
| Create with invalid email | POST | 400 Bad Request |
| Create with duplicate email | POST | 409 Conflict |
| Get all agents | GET | 200 OK |
| Get agent by valid ID | GET | 200 OK |
| Get agent by invalid ID | GET | 404 Not Found |
| Update existing agent | PUT | 200 OK |
| Update non-existent agent | PUT | 404 Not Found |
| Update with invalid data | PUT | 400 Bad Request |
| Delete existing agent | DELETE | 200 OK |
| Delete non-existent agent | DELETE | 404 Not Found |
