# PlaywrightAPIAutomation

# 🚀 Playwright API Automation

## 📌 Project Overview

This repository contains API automation tests developed using
Playwright and JavaScript.

The project focuses on learning and implementing REST API
automation, including authentication, booking creation,
booking updates, response validation, and API assertions.

The tests use the Restful Booker API, a public API designed
for practicing API testing.

## 🛠️ Tech Stack

- JavaScript
- Node.js
- Playwright Test
- REST API
- JSON
- Git & GitHub
- Visual Studio Code

## 🌐 API Under Test

Base URL:
https://restful-booker.herokuapp.com

## ✅ API Test Scenarios

### 1. Authentication API (POST)

Endpoint: `/auth`

- Send username and password.
- Validate the authentication response.
- Extract the authentication token.
- Reuse the token for authorized API requests.

### 2. Create Booking API (POST)

Endpoint: `/booking`

- Create a booking using JSON request data.
- Extract the dynamically generated booking ID.
- Validate the API response.
- Verify booking details.

### 3. Update Booking API (PATCH)

Endpoint: `/booking/{bookingId}`

- Update an existing booking.
- Pass the authentication token in request headers.
- Update firstname and lastname.
- Validate the response status code.
- Verify updated booking details.

## 📂 Project Structure

The repository uses a Playwright test structure.

Example:

PlaywrightAPIAutomation/
│
├── tests/
│   └── APIPostandPut.spec.js
│
├── playwright.config.js
├── package.json
├── package-lock.json
└── README.md

Note: The structure above is illustrative and may differ
from the current repository.

## ⚙️ Installation and Setup

### Step 1: Clone the repository

```bash
git clone https://github.com/skarsalan91/PlaywrightAPIAutomation.git
```

### Step 2: Navigate to the project

```bash
cd PlaywrightAPIAutomation
```

### Step 3: Install dependencies

```bash
npm install
```

If Playwright Test is not installed:

```bash
npm install -D @playwright/test
```

### Step 4: Install Playwright browsers

```bash
npx playwright install
```

## ▶️ Execute API Tests

### Run all tests

```bash
npx playwright test
```

### Run a specific test

```bash
npx playwright test tests/APIPostandPut.spec.js
```

### Run tests in UI mode

```bash
npx playwright test --ui
```

### Run tests with HTML reporting

```bash
npx playwright test --reporter=html
```

### Open the HTML report

```bash
npx playwright show-report
```

## 🔍 API Validations

The project demonstrates API response validations using
Playwright assertions.

Example:

```javascript
expect(response.status()).toBe(200);
```

Validate response data:

```javascript
expect(responseBody.firstname).toBe("James");

expect(responseBody.lastname).toBe("Black");
```

## 🔐 Authentication Handling

Authentication tokens are dynamically extracted from
the authentication API response.

Example:

```javascript
const authResponse = await request.post(
  'https://restful-booker.herokuapp.com/auth',
  {
    data: {
      username: 'admin',
      password: 'password123'
    }
  }
);

const authBody = await authResponse.json();

const token = authBody.token;
```

The generated token is passed in subsequent authorized
API requests.

```javascript
headers: {
  "Content-Type": "application/json",
  "Accept": "application/json",
  "Cookie": "token=" + token
}
```

## 📊 Test Reporting

Playwright provides HTML test reports containing:

- Test execution results
- Passed and failed test cases
- Error messages
- Execution duration
- Test execution steps

Generate and view the report using:

```bash
npx playwright test --reporter=html
```

```bash
npx playwright show-report
```

## 🎯 Learning Objectives

This project is part of my hands-on learning journey
in API Test Automation.

The key learning objectives include:

- Understanding REST API concepts
- Working with HTTP methods
- Sending JSON request payloads
- Handling authentication tokens
- Extracting dynamic response values
- Chaining multiple API requests
- Writing Playwright assertions
- Debugging API failures
- Generating HTML test reports
- Maintaining automation code using Git and GitHub

## 🚀 Future Enhancements

Planned improvements:

- [ ] Add GET API tests
- [ ] Add PUT API tests
- [ ] Add DELETE API tests
- [ ] Implement negative test scenarios
- [ ] Add reusable API helper functions
- [ ] Implement data-driven testing
- [ ] Improve test data management
- [ ] Integrate GitHub Actions for CI/CD
- [ ] Add environment-based configurations

## 👨‍💻 Author

**skarsalan91**

GitHub:
https://github.com/skarsalan91

## ⭐ About This Repository

This repository documents my practical learning journey
in Playwright API Automation.

The goal is to continuously improve API testing skills
by implementing real-world automation scenarios and
following automation testing best practices.
