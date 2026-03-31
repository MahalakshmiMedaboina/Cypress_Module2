# Cypress API Testing

A comprehensive suite of API tests using Cypress to validate HTTP operations on a mock API service.

## Overview

This project contains automated API tests for learning and demonstrating API testing using Cypress. Tests cover the main HTTP methods (GET, POST, PUT, DELETE) against the JSONPlaceholder fake API.

## Prerequisites

- **Node.js** (v14 or higher)
- **npm** (comes with Node.js)

## Installation

1. Navigate to the project directory:
   ```bash
   cd Cypress_API_Testing2
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Project Structure

```
Cypress_API_Testing2/
├── cypress/
│   ├── e2e/                      # End-to-end test files
│   │   ├── api_GET.cy.js        # GET request tests
│   │   ├── api_POST.cy.js       # POST request tests
│   │   ├── api_PUT.cy.js        # PUT request tests
│   │   ├── api_DELETE.cy.js     # DELETE request tests
│   │   └── api2.cy.js           # Additional API tests
│   ├── fixtures/                 # Test data files
│   │   └── example.json         # Sample test data
│   └── support/                  # Support files
│       ├── commands.js          # Custom Cypress commands
│       └── e2e.js               # E2E test setup and hooks
├── cypress.config.js             # Cypress configuration
├── package.json                  # Project dependencies
└── README.md                      # This file
```

## Configuration

The project is configured to test against **JSONPlaceholder** (https://jsonplaceholder.typicode.com), a free fake API service for testing and prototyping.

### Key Configuration Settings (cypress.config.js)
- **baseUrl**: `https://jsonplaceholder.typicode.com`
- **screenshotOnRunFailure**: false
- **video**: false

## Test Files Description

### api_GET.cy.js
Tests GET request functionality to retrieve data from the API.

### api_POST.cy.js
Tests POST request functionality to create new resources.

### api_PUT.cy.js
Tests PUT request functionality to update existing resources.

### api_DELETE.cy.js
Tests DELETE request functionality to remove resources.

### api2.cy.js
Additional API test scenarios and edge cases.

## Running Tests

### Run all tests in the Cypress UI
```bash
npx cypress open
```

### Run all tests in headless mode
```bash
npx cypress run
```

### Run a specific test file
```bash
npx cypress run --spec "cypress/e2e/api_GET.cy.js"
```

### Run tests in a specific browser
```bash
npx cypress run --browser chrome
```

## API Endpoints

Tests interact with the following JSONPlaceholder endpoints:
- `/posts` - Posts resource
- `/users` - Users resource
- `/comments` - Comments resource
- `/albums` - Albums resource
- `/photos` - Photos resource

## Fixtures

The `fixtures/` directory contains test data files:
- **example.json** - Sample data for use in test cases

## Support Files

- **commands.js** - Custom Cypress commands for reusable test logic
- **e2e.js** - Global E2E test configuration and hooks

## Dependencies

- **cypress** (^15.10.0) - End-to-end testing framework

## Learning Resources

This project is part of a Udemy course on Cypress API Testing. It demonstrates:
- Making HTTP requests with Cypress
- Validating API responses
- Handling test data with fixtures
- Creating reusable test commands
- Testing CRUD operations

## Notes

- All tests use the JSONPlaceholder API, which is a public fake API for testing
- No actual data is persisted
- Tests are read-only in nature and won't affect production data

## Getting Started

1. Install dependencies: `npm install`
2. Open Cypress: `npx cypress open`
3. Select the appropriate test file to run
4. View test execution in real-time in the Cypress UI

## License

ISC

## Author

Created as part of Cypress API Testing learning path on Udemy.
