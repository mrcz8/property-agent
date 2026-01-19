# Property Agent Application - Data Model

## Entity Relationship Diagram (ERD)

```
┌─────────────────────┐       ┌─────────────────────┐
│   PROPERTY_AGENT    │       │      PROPERTY       │
├─────────────────────┤       ├─────────────────────┤
│ PK id: UUID         │       │ PK id: UUID         │
│    firstName: String│       │ FK agentId: UUID    │──┐
│    lastName: String │       │    address: String  │  │
│    email: String    │◄──────│    city: String     │  │
│    mobileNumber:    │   1:N │    state: String    │  │
│         String      │       │    zipCode: String  │  │
│    createdAt: Date  │       │    rentAmount:      │  │
│    updatedAt: Date  │       │         Decimal     │  │
└─────────────────────┘       │    createdAt: Date  │  │
         │                    │    updatedAt: Date  │  │
         │                    └─────────────────────┘  │
         │                             │               │
         │ 1:N                         │ 1:N           │
         ▼                             ▼               │
┌─────────────────────┐       ┌─────────────────────┐  │
│        NOTE         │       │       TENANT        │  │
├─────────────────────┤       ├─────────────────────┤  │
│ PK id: UUID         │       │ PK id: UUID         │  │
│ FK agentId: UUID    │       │ FK propertyId: UUID │──┘
│ FK propertyId: UUID │       │    firstName: String│
│    title: String    │       │    lastName: String │
│    description: Text│       │    email: String    │
│    noteType: Enum   │       │    phone: String    │
│    dueDate: Date    │       │    familyName:String│
│    isCompleted: Bool│       │    isPrimary: Bool  │
│    createdAt: Date  │       │    leaseStartDate:  │
│    updatedAt: Date  │       │         Date        │
└─────────────────────┘       │    leaseEndDate:Date│
                              │    createdAt: Date  │
                              │    updatedAt: Date  │
                              └─────────────────────┘
```

## Tables Description

### 1. PROPERTY_AGENT
The main entity representing a property agent who manages rental properties.

| Column       | Type         | Constraints                    |
|--------------|--------------|--------------------------------|
| id           | UUID         | PRIMARY KEY                    |
| firstName    | VARCHAR(100) | NOT NULL                       |
| lastName     | VARCHAR(100) | NOT NULL                       |
| email        | VARCHAR(255) | NOT NULL, UNIQUE               |
| mobileNumber | VARCHAR(20)  | NOT NULL                       |
| createdAt    | TIMESTAMP    | NOT NULL, DEFAULT CURRENT_TIME |
| updatedAt    | TIMESTAMP    | NOT NULL, DEFAULT CURRENT_TIME |

### 2. PROPERTY
Represents rental properties managed by an agent.

| Column     | Type           | Constraints                              |
|------------|----------------|------------------------------------------|
| id         | UUID           | PRIMARY KEY                              |
| agentId    | UUID           | NOT NULL, FOREIGN KEY -> PROPERTY_AGENT  |
| address    | VARCHAR(255)   | NOT NULL                                 |
| city       | VARCHAR(100)   | NOT NULL                                 |
| state      | VARCHAR(100)   | NOT NULL                                 |
| zipCode    | VARCHAR(20)    | NOT NULL                                 |
| rentAmount | DECIMAL(10,2)  | NOT NULL                                 |
| createdAt  | TIMESTAMP      | NOT NULL, DEFAULT CURRENT_TIME           |
| updatedAt  | TIMESTAMP      | NOT NULL, DEFAULT CURRENT_TIME           |

### 3. TENANT
Represents tenants living in a property. Multiple tenants can belong to one family.

| Column         | Type         | Constraints                         |
|----------------|--------------|-------------------------------------|
| id             | UUID         | PRIMARY KEY                         |
| propertyId     | UUID         | NOT NULL, FOREIGN KEY -> PROPERTY   |
| firstName      | VARCHAR(100) | NOT NULL                            |
| lastName       | VARCHAR(100) | NOT NULL                            |
| email          | VARCHAR(255) | NULL                                |
| phone          | VARCHAR(20)  | NULL                                |
| familyName     | VARCHAR(100) | NOT NULL (groups tenants by family) |
| isPrimary      | BOOLEAN      | NOT NULL, DEFAULT FALSE             |
| leaseStartDate | DATE         | NOT NULL                            |
| leaseEndDate   | DATE         | NULL                                |
| createdAt      | TIMESTAMP    | NOT NULL, DEFAULT CURRENT_TIME      |
| updatedAt      | TIMESTAMP    | NOT NULL, DEFAULT CURRENT_TIME      |

### 4. NOTE
Represents notes and reminders created by agents for properties.

| Column      | Type         | Constraints                              |
|-------------|--------------|------------------------------------------|
| id          | UUID         | PRIMARY KEY                              |
| agentId     | UUID         | NOT NULL, FOREIGN KEY -> PROPERTY_AGENT  |
| propertyId  | UUID         | NULL, FOREIGN KEY -> PROPERTY            |
| title       | VARCHAR(255) | NOT NULL                                 |
| description | TEXT         | NULL                                     |
| noteType    | ENUM         | NOT NULL (MAINTENANCE, PEST_CONTROL, REMINDER, OTHER) |
| dueDate     | DATE         | NULL                                     |
| isCompleted | BOOLEAN      | NOT NULL, DEFAULT FALSE                  |
| createdAt   | TIMESTAMP    | NOT NULL, DEFAULT CURRENT_TIME           |
| updatedAt   | TIMESTAMP    | NOT NULL, DEFAULT CURRENT_TIME           |

## Relationships

1. **PROPERTY_AGENT → PROPERTY** (One-to-Many)
   - One agent can manage multiple properties
   - Each property belongs to exactly one agent

2. **PROPERTY → TENANT** (One-to-Many)
   - One property can have multiple tenants
   - All tenants in a property belong to a single family (identified by familyName)
   - Each tenant is associated with exactly one property

3. **PROPERTY_AGENT → NOTE** (One-to-Many)
   - One agent can create multiple notes
   - Each note belongs to exactly one agent

4. **PROPERTY → NOTE** (One-to-Many, Optional)
   - A note can optionally be associated with a specific property
   - One property can have multiple notes

## Constraints Summary

- All primary keys use UUID for uniqueness
- Email in PROPERTY_AGENT must be unique
- Foreign keys enforce referential integrity
- Timestamps auto-populate on creation and update
- Tenants are grouped by familyName within a property
