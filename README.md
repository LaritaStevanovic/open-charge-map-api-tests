# Open Charge Map API Testing

## Overview

This project contains automated API tests for the Open Charge Map API, implemented using Cypress and JavaScript.

Two API endpoints are covered:

- **GET /poi/** – retrieves charging stations based on geographical coordinates and distance.
- **GET /referencedata/** – retrieves reference data, including charger types, connection types, countries, operators, and other reference values.

The repository also includes manual test documentation and test flow diagrams.

## Technologies

- JavaScript
- Cypress
- AJV – JSON Schema validation
- ajv-formats – additional JSON Schema format validation
- dotenv – environment variable management

## Project Setup

### 1. Clone the repository

```bash
git clone https://github.com/LaritaStevanovic/open-charge-map-api-tests.git
cd open-charge-map-api-tests
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

The API key is managed using environment variables with the dotenv package.

A `.env.example` file is provided as a template.

1. Create a copy of `.env.example` and rename it to `.env`.
2. Add your Open Charge Map API key:

```env
OCM_API_KEY=your_api_key_here
```

The `.env` file is excluded from version control through `.gitignore` to prevent exposing sensitive credentials.

### 4. Run the tests

Run all tests in headless mode:

```bash
npm test
```

Open Cypress Test Runner:

```bash
npm run test:open
```

## Test Coverage

### 1. POI Endpoint

**Endpoint:** `GET /poi/`

The test validates:

- HTTP status code is 200.
- Response time is below 1000 ms.
- Response body matches the defined JSON Schema.
- Response body is an array containing at least one result.
- Number of returned results does not exceed the requested maximum.
- Each charging station contains valid ID, UUID, address information, and connections.
- Returned coordinates are within the expected geographical range.
- Distance of each charging station does not exceed the requested distance.

### 2. Reference Data Endpoint

**Endpoint:** `GET /referencedata/`

The test validates:

- HTTP status code is 200.
- Response time is below 1000 ms.
- Response body matches the defined JSON Schema.
- Reference data arrays are present and non-empty.
- Reference data entries contain valid IDs and titles.
- IDs are unique within each reference data array.
- Serbia is present in the country reference data.
- Metadata fields reference existing data types.

## Manual Test Documentation

The repository includes an Excel workbook containing four documentation sections:

- **Test Cases** – Manual test cases covering the defined scenarios.
- **Test Data** – Test data used during test execution.
- **Bug Report** – Documented bug report, including reproduction steps, expected and actual results.
- **Regression Checklist** – Checklist of scenarios to be verified during regression testing.

[View Manual Test Documentation](docs/manual-assignement.xlsx)

## Test Flow Diagram

The test flow diagram is available below:

![Test Flow Diagram](docs/diagrams/test-flow.png)

## Test Results

Both endpoint tests passed successfully during local execution.

The tests cover HTTP response validation, response time, JSON Schema validation, and endpoint-specific data integrity checks.

## Observations

- The POI endpoint returns charging station data based on the provided geographical coordinates and search radius.
- The returned results contain location details, address information, and charging connection data.
- The Reference Data endpoint provides predefined values used to describe charging station attributes.
- Both endpoints returned valid responses and passed all implemented assertions during local execution.
- Response time may vary depending on network conditions and API server performance.

## Project Structure

```text
open-charge-map-api-tests/
├── cypress/
│   ├── e2e/
│   │   ├── poi.cy.js
│   │   └── referenceData.cy.js
│   └── schemas/
│       ├── poi.schema.json
│       └── referenceData.schema.json
├── docs/
│   ├── diagrams/
│   │   └── test-flow.png
│   └── manual-assignement.xlsx
├── .env.example
├── .gitignore
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md