PRD : stands for (Project Requiremnet Document)

                                    Structuring of the folders

src
│
├── controllers   // Handle the main business logic; receive requests from routes,
│                 // process them (with help from services/models), and send responses.
│
├── db            // Database-related setup and configuration (e.g., connection files,
│                 // migration scripts, seed data).
│
├── middlewares   // Functions that run between request and response, such as
│                 // authentication, logging, error handling, request validation, etc.
│
├── models        // Define the database schemas/entities (e.g., using Mongoose, Sequelize),
│                 // and interact with the database.
│
├── routes        // Define the API endpoints (e.g., /users, /products),
│                 // and map them to specific controller functions.
│
├── utils         // Helper/utility functions that can be reused across the project,
│                 // such as formatters, constants, custom error classes.
│
└── validators    // Schema validation logic (e.g., using Joi, Yup, or express-validator)
                  // to validate incoming request data before passing it to controllers.