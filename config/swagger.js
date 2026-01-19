const swaggerJsdoc = require("swagger-jsdoc");

const options = {
  definition: {
    openapi: "3.0.0",
    info: {
      title: "CSE 341 Project 2 API",
      version: "1.0.0",
      description:
        "A RESTful API for managing users and projects with full CRUD operations, validation, and error handling",
      contact: {
        name: "API Support",
        email: "support@example.com",
      },
    },
    servers: [
      {
        url: "http://localhost:3000",
        description: "Development server",
      },
      {
        url: process.env.RENDER_URL || "https://yourrender.onrender.com",
        description: "Production server",
      },
    ],
    components: {
      schemas: {
        User: {
          type: "object",
          required: [
            "name",
            "email",
            "phone",
            "department",
            "role",
            "joinDate",
          ],
          properties: {
            _id: {
              type: "string",
              description: "MongoDB Object ID",
            },
            name: {
              type: "string",
              minLength: 3,
              maxLength: 50,
              description: "User's full name",
            },
            email: {
              type: "string",
              format: "email",
              description: "User's email address",
            },
            phone: {
              type: "string",
              pattern: "^[0-9\\-\\(\\)\\s]+$",
              description: "User's phone number",
            },
            department: {
              type: "string",
              minLength: 3,
              maxLength: 50,
              description: "Department name",
            },
            role: {
              type: "string",
              enum: ["admin", "user", "manager"],
              description: "User role",
            },
            joinDate: {
              type: "string",
              format: "date",
              description: "When user joined",
            },
            isActive: {
              type: "boolean",
              default: true,
              description: "User status",
            },
          },
          example: {
            _id: "507f1f77bcf86cd799439011",
            name: "João Silva",
            email: "joao@example.com",
            phone: "(555) 123-4567",
            department: "Engenharia",
            role: "manager",
            joinDate: "2024-01-15",
            isActive: true,
          },
        },
        Project: {
          type: "object",
          required: [
            "name",
            "description",
            "startDate",
            "endDate",
            "status",
            "budget",
            "manager",
            "team",
          ],
          properties: {
            _id: {
              type: "string",
              description: "MongoDB Object ID",
            },
            name: {
              type: "string",
              minLength: 3,
              maxLength: 100,
              description: "Project name",
            },
            description: {
              type: "string",
              minLength: 10,
              maxLength: 500,
              description: "Project description",
            },
            startDate: {
              type: "string",
              format: "date",
              description: "Project start date",
            },
            endDate: {
              type: "string",
              format: "date",
              description: "Project end date",
            },
            status: {
              type: "string",
              enum: ["planning", "active", "on-hold", "completed"],
              description: "Project status",
            },
            budget: {
              type: "number",
              minimum: 0,
              description: "Project budget",
            },
            manager: {
              type: "string",
              description: "Project manager name",
            },
            team: {
              type: "array",
              items: {
                type: "string",
              },
              description: "Array of team member IDs",
            },
          },
          example: {
            _id: "507f1f77bcf86cd799439012",
            name: "Website Redesign",
            description:
              "Complete redesign of the company website with modern UI/UX",
            startDate: "2024-02-01",
            endDate: "2024-05-31",
            status: "active",
            budget: 50000,
            manager: "John Doe",
            team: ["user1", "user2", "user3"],
          },
        },
        ValidationError: {
          type: "object",
          properties: {
            message: {
              type: "string",
              example: "Validation error",
            },
            status: {
              type: "number",
              example: 400,
            },
            errors: {
              type: "array",
              items: {
                type: "object",
                properties: {
                  field: {
                    type: "string",
                    example: "email",
                  },
                  message: {
                    type: "string",
                    example: '"email" must be a valid email',
                  },
                },
              },
            },
          },
        },
        Error: {
          type: "object",
          properties: {
            message: {
              type: "string",
              example: "Internal Server Error",
            },
            status: {
              type: "number",
              example: 500,
            },
          },
        },
      },
    },
  },
  apis: ["./routes/*.js"],
};

const swaggerSpec = swaggerJsdoc(options);

module.exports = swaggerSpec;
