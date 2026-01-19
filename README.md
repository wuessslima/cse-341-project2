# CSE 341 Project 2 - CRUD API

A RESTful API built with Node.js and Express that performs CRUD operations on MongoDB collections.

## Project Structure

```
cse-341-project2/
├── config/
│   └── database.js         # MongoDB connection configuration
├── controllers/
│   ├── userController.js   # User CRUD logic
│   └── projectController.js # Project CRUD logic
├── middleware/
│   └── validation.js       # Joi validation schemas
├── routes/
│   ├── users.js            # User API endpoints
│   └── projects.js         # Project API endpoints
├── server.js               # Main Express server
├── .env.example            # Environment variables template
├── .gitignore              # Git ignore file
└── package.json            # Node.js dependencies
```

## Setup Instructions

1. **Copy environment variables:**
   ```bash
   cp .env.example .env
   ```

2. **Update .env with your MongoDB credentials:**
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/project2?retryWrites=true&w=majority
   PORT=3000
   NODE_ENV=development
   ```

3. **Install dependencies:**
   ```bash
   npm install
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

5. **Start the production server:**
   ```bash
   npm start
   ```

## Collections

### Users Collection
- **name** (string, required): User's full name
- **email** (string, required): User's email address
- **phone** (string, required): User's phone number
- **department** (string, required): Department name
- **role** (string, required): 'admin', 'user', or 'manager'
- **joinDate** (date, required): When user joined
- **isActive** (boolean): User status

### Projects Collection
- **name** (string, required): Project name
- **description** (string, required): Project description
- **startDate** (date, required): Project start date
- **endDate** (date, required): Project end date
- **status** (string, required): 'planning', 'active', 'on-hold', or 'completed'
- **budget** (number, required): Project budget
- **manager** (string, required): Project manager name
- **team** (array, required): Array of team member IDs

## API Endpoints

### Users API

#### Get all users
```
GET /api/users
```

#### Get user by ID
```
GET /api/users/:id
```

#### Create user
```
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "(555) 123-4567",
  "department": "Engineering",
  "role": "manager",
  "joinDate": "2024-01-15",
  "isActive": true
}
```

#### Update user
```
PUT /api/users/:id
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "phone": "(555) 987-6543",
  "department": "Management",
  "role": "admin",
  "joinDate": "2024-01-15",
  "isActive": true
}
```

#### Delete user
```
DELETE /api/users/:id
```

### Projects API

#### Get all projects
```
GET /api/projects
```

#### Get project by ID
```
GET /api/projects/:id
```

#### Create project
```
POST /api/projects
Content-Type: application/json

{
  "name": "Website Redesign",
  "description": "Complete redesign of the company website with modern UI/UX",
  "startDate": "2024-02-01",
  "endDate": "2024-05-31",
  "status": "active",
  "budget": 50000,
  "manager": "John Doe",
  "team": ["user1_id", "user2_id", "user3_id"]
}
```

#### Update project
```
PUT /api/projects/:id
Content-Type: application/json

{
  "name": "Website Redesign",
  "description": "Complete redesign of the company website with modern UI/UX",
  "startDate": "2024-02-01",
  "endDate": "2024-06-30",
  "status": "on-hold",
  "budget": 55000,
  "manager": "Jane Doe",
  "team": ["user1_id", "user2_id"]
}
```

#### Delete project
```
DELETE /api/projects/:id
```

## Validation

All endpoints validate input data using Joi schemas:
- Required fields are enforced
- String lengths are validated
- Phone numbers must contain only digits, hyphens, parentheses, and spaces
- Email format is validated
- Dates are validated (end date must be after start date)
- Enum values are restricted to allowed options

## Error Handling

All errors return JSON responses with:
- `message`: Error description
- `status`: HTTP status code
- `errors`: Array of validation errors (if applicable)

Example error response:
```json
{
  "message": "Validation error",
  "status": 400,
  "errors": [
    {
      "field": "name",
      "message": "\"name\" is required"
    }
  ]
}
```

## Technologies

- **Express.js**: Web framework
- **MongoDB**: Database
- **Joi**: Data validation
- **Dotenv**: Environment variables
- **Nodemon**: Development tool for auto-restart

## Notes

- The `.env` file should never be committed to git (included in `.gitignore`)
- All IDs are MongoDB ObjectIds
- Validation errors are returned with status 400
- Not found errors return status 404
- Server errors return status 500
