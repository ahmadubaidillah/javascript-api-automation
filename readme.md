# Javascript API Automation — Books Management System API

API automation testing project for the [FakeRestAPI Books Management System](https://fakerestapi.azurewebsites.net/index.html), built with **Mocha**, **Chai**, **Supertest**, and **JSON Schema** validation. Created as a hands-on QA Automation portfolio project.

---

## 🧰 Tech Stack

| Tool                                                     | Purpose                      |
| -------------------------------------------------------- | ---------------------------- |
| [Mocha](https://mochajs.org/)                            | Test runner / test framework |
| [Chai](https://www.chaijs.com/)                          | Assertion library            |
| [Supertest](https://github.com/ladjs/supertest)          | HTTP request testing         |
| [jsonschema](https://github.com/tdegrunt/jsonschema)     | Response schema validation   |
| [Mochawesome](https://github.com/adamgruber/mochawesome) | HTML/JSON test reporting     |
| Node.js                                                  | Runtime environment          |

---

## ✅ Scope of Testing

This suite covers CRUD operations and both **positive** and **negative** test scenarios for three resources:

### Authors API

- `GET /api/v1/Authors` — get all authors
- `GET /api/v1/Authors/{id}` — get author by id
- `GET /api/v1/Authors/authors/books/{idBook}` — get authors by book id
- `POST /api/v1/Authors` — create author
- `PUT /api/v1/Authors/{id}` — update author
- `DELETE /api/v1/Authors/{id}` — delete author

### Books API

- `GET /api/v1/Books` — get all books
- `GET /api/v1/Books/{id}` — get book by id
- `POST /api/v1/Books` — create book
- `PUT /api/v1/Books/{id}` — update book
- `DELETE /api/v1/Books/{id}` — delete book

### Cover Photos API

- `GET /api/v1/CoverPhotos` — get all cover photos
- `GET /api/v1/CoverPhotos/{id}` — get cover photo by id
- `GET /api/v1/CoverPhotos/books/covers/{idBook}` — get cover photos by book id
- `POST /api/v1/CoverPhotos` — create cover photo
- `PUT /api/v1/CoverPhotos/{id}` — update cover photo
- `DELETE /api/v1/CoverPhotos/{id}` — delete cover photo

Each endpoint is validated for:

- ✅ Correct HTTP status code
- ✅ Response body structure against a JSON Schema
- ✅ Expected field values
- ✅ Negative cases: invalid id type, non-existent id, negative id, missing required fields, invalid field data types, empty request body

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- npm (comes with Node.js)

### Installation

```bash
git clone https://github.com/<your-username>/javascript-api-automation.git
cd javascript-api-automation
npm install
```

### Running the tests

Run the full suite (Authors, Books, Cover Photos):

```bash
npm run test
```

Run a specific module only:

```bash
npm run test:authors
npm run test:books
npm run test:coverphotos
```

### Viewing the report

After running `npm run test`, an HTML report is generated at:

```
reports/api-test-report.html
```

Open it directly in your browser to see a full pass/fail summary, charts, and error details for any failed test.

---

## 🗂️ Test Documentation

A full test scenario & test case matrix (covering all endpoints, positive/negative cases, and priority levels) is available here:
📄 [`docs/TestScenario-and-TestCase.xlsx`](./docs/TestScenario-and-TestCase.xlsx) / [Test Scenario and Test Case spreadsheets](https://docs.google.com/spreadsheets/d/1k4u8CIkBIFiE-bTkfs1vXm-JE7ZzKZ7i/edit?usp=sharing&ouid=107945308943020539598&rtpof=true&sd=true)

Bug reports documentation is available here:
[`docs/Bug-Reports.xlsx`](./docs/Bug-Reports.xlsx) / [Bug Reports spreadsheets](https://docs.google.com/spreadsheets/d/1x2VY2K9i2GQ5Pi08a64Dl0pCr8mnsrqe/edit?usp=sharing&ouid=107945308943020539598&rtpof=true&sd=true)

---

## 🎯 What This Project Demonstrates

- Designing structured test scenarios and test cases before automating
- REST API testing fundamentals (CRUD, status codes, response validation)
- Schema-based response validation using JSON Schema
- Positive and negative testing strategy
- Configuring a test runner and generating readable, shareable HTML reports

---

## 👤 Author

**Ahmad Ubaidillah Asshidiqi**
Junior QA Engineer

- LinkedIn: [LinkedIn](https://id.linkedin.com/in/ahmad-ubaidillah-asshidiqi)
- GitHub: [Github](https://github.com/ahmadubaidillah)
