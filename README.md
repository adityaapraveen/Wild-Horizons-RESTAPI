# Wild Horizons REST API

A vanilla Node.js REST API built from scratch that showcases the world's most fascinating travel destinations. This project demonstrates core REST API concepts including routing, request handling, data filtering, and HTTP response management using only the Node.js `http` module—no external frameworks required.

---

## Table of Contents

- [Project Overview](#project-overview)
- [Learning Objectives](#learning-objectives)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Endpoints](#api-endpoints)
- [Core Concepts Explained](#core-concepts-explained)
- [Code Architecture & Design Patterns](#code-architecture--design-patterns)
- [Detailed Feature Implementation](#detailed-feature-implementation)
- [Request/Response Examples](#requestresponse-examples)
- [Key Learning Points](#key-learning-points)
- [How to Extend the Project](#how-to-extend-the-project)

---

## Project Overview

**Wild Horizons** is a RESTful API that serves data about incredible travel destinations from around the world, including locations like the Waitomo Glowworm Caves, The Door to Hell, and the Underwater Waterfall. The API supports multiple filtering mechanisms to help users find destinations based on their preferences.

This project is built entirely using **vanilla Node.js**—meaning I used only the built-in `http` module and no external frameworks like Express or Fastify. This approach provided excellent learning value as it exposed the fundamental concepts of web servers and HTTP request/response handling.

### What Makes This Project Special?

- **Framework-Free**: Built with only Node.js core modules to understand HTTP fundamentals
- **Clean Architecture**: Separated concerns with modular utility functions
- **Multiple Filtering Options**: Path parameters and query parameters for flexible data retrieval
- **CORS Enabled**: Configured to accept requests from different origins
- **Educational Focus**: Every concept is documented to show what I learnt in REST API development

---

## Learning Objectives

Through building this project, I learnt:

1. **HTTP Server Basics** - How to create a server using Node.js's `http.createServer()`
2. **Request Parsing** - How to extract and parse URL path segments and query parameters
3. **Routing Logic** - How to implement conditional routing based on URL patterns and HTTP methods
4. **URL Manipulation** - Using the `URL` API to parse and extract query parameters
5. **Data Filtering** - Implementing filter functions for different parameter types
6. **HTTP Response Handling** - Setting headers, status codes, and sending JSON responses
7. **CORS Concepts** - Understanding cross-origin requests and CORS headers
8. **Module Structure** - Organizing code into logical, reusable modules
9. **Async/Await** - Handling asynchronous operations in request handlers
10. **JSON APIs** - Building RESTful interfaces that return structured data

---

## Tech Stack

- **Runtime**: Node.js (v14+)
- **Language**: JavaScript (ES Modules)
- **Core Module**: `node:http` (built-in)
- **Architecture**: Vanilla REST API (no frameworks)
- **Data Storage**: In-memory JavaScript objects (no database required for this demo)

### Why Vanilla Node.js?

Building REST APIs with vanilla Node.js helped me:
- Understand the **why** behind frameworks
- Grasp HTTP fundamentals without abstractions
- Write more efficient code when frameworks aren't needed
- Debug issues more effectively
- Appreciate what frameworks do

---
 
## Project Structure

```
WildHorionsRESTAPI/
├── server.js                          # Main HTTP server & routing logic
├── package.json                       # Project metadata & dependencies
├── README.md                          # This file
├── data/
│   └── data.js                        # Destination dataset
├── database/
│   └── db.js                          # Data retrieval function
└── utils/
    ├── getDataByPathParams.js         # Path parameter filtering
    ├── getDataByQueryParams.js        # Query parameter filtering
    └── sendJSONResponse.js            # HTTP response utility
```

### File Responsibilities

| File | Purpose | Key Concepts |
|------|---------|--------------|
| `server.js` | HTTP server, request routing, business logic | Server creation, URL parsing, routing |
| `data.js` | Travel destination dataset | Data structure, ES modules export |
| `db.js` | Simulated database layer | Async functions, data abstraction |
| `getDataByPathParams.js` | Filters by path parameters (continent/country) | Array methods, string comparison |
| `getDataByQueryParams.js` | Filters by query string parameters | URL parsing, conditional filtering |
| `sendJSONResponse.js` | Standardized response formatter | Headers, status codes, CORS |

---

## Getting Started

### Prerequisites

- Node.js v14 or higher installed on your system
- Basic knowledge of JavaScript and REST APIs

### Installation

```bash
# Clone the repository (or download the files)
git clone https://github.com/adityaapraveen/Wild-Horizons.git
cd Wild-Horizons

# No external dependencies needed! This is vanilla Node.js
```

### Running the Server

```bash
# Start the server
npm start

# Or run directly
node server.js
```

**Expected Output:**
```
Connected on port: 8000
```

The server is now running on `http://localhost:8000` 

### Stopping the Server

Press `Ctrl + C` in the terminal to stop the server.

---

## API Endpoints

### 1. Get All Destinations

**Endpoint:** `GET /api`

**Description:** Retrieve all destinations with optional filtering

**Query Parameters:**
- `continent` (optional): Filter by continent name
- `country` (optional): Filter by country name
- `is_open_to_public` (optional): Filter by public accessibility (true/false)

**Status Code:** `200 OK`

---

### 2. Get Destinations by Continent

**Endpoint:** `GET /api/continent/:continentName`

**Description:** Retrieve all destinations in a specific continent

**Path Parameters:**
- `:continentName` - The name of the continent (e.g., "Asia", "Oceania")

**Status Code:** `200 OK`

---

### 3. Get Destinations by Country

**Endpoint:** `GET /api/country/:countryName`

**Description:** Retrieve all destinations in a specific country

**Path Parameters:**
- `:countryName` - The name of the country (e.g., "New Zealand", "Mauritius")

**Status Code:** `200 OK`

---

### 4. Invalid Route

**Endpoint:** Any route not matching above patterns

**Status Code:** `404 Not Found`

**Response:**
```json
{
  "error": "not found",
  "message": "The requested route does not exist"
}
```

---



## Code Architecture & Design Patterns

### Separation of Concerns

The project follows clean architecture by separating:

1. **Server Logic** (`server.js`) - HTTP handling and routing
2. **Data Layer** (`database/db.js`) - Data retrieval abstraction
3. **Business Logic** (`utils/`) - Filtering and transformation
4. **Response Formatting** (`sendJSONResponse.js`) - HTTP response standardization

### Benefits:
- **Maintainability**: Each file has a single responsibility
- **Testability**: Functions are isolated and easy to test
- **Reusability**: Utility functions can be used in multiple endpoints
- **Scalability**: Easy to add new endpoints or filters

---

## Detailed Feature Implementation

### Feature 1: Query Parameter Filtering

**Use Case:** User wants to find all destinations in a specific continent

**Request:** `GET /api?continent=Asia`

**Flow:**
```
1. User makes request
2. Server parses URL and extracts queryObj: { continent: "Asia" }
3. Gets all destinations from database
4. Passes destinations and filters to getDataByQueryParams()
5. Function filters destinations by continent (case-insensitive)
6. Returns filtered array
7. sendJSONResponse() formats and sends JSON response
```

**Code in server.js:**
```javascript
if (urlObj.pathname === '/api' && req.method === 'GET') {
    let filteredData = getDataByQueryParams(destinations, queryObj)
    sendJSONResponse(res, 200, filteredData)
}
```

### Feature 2: Path Parameter Filtering

**Use Case:** User wants all destinations in a specific continent via URL path

**Request:** `GET /api/continent/Asia`

**Flow:**
```
1. User makes request to /api/continent/Asia
2. Server detects path starts with '/api/continent'
3. Extracts 'Asia' from URL using split('/').pop()
4. Calls getDataByPathParams() with locationType='continent' and value='Asia'
5. Returns matching destinations
6. sendJSONResponse() sends JSON response
```

**Code in server.js:**
```javascript
else if (req.url.startsWith('/api/continent') && req.method === 'GET') {
    const continent = req.url.split('/').pop()
    const filteredData = getDataByPathParams(destinations, 'continent', continent)
    sendJSONResponse(res, 200, filteredData)
}
```

### Feature 3: Error Handling

**Use Case:** User requests a non-existent route

**Request:** `GET /api/invalid`

**Flow:**
```
1. URL doesn't match any conditions
2. Falls through to else block
3. Sends 404 status with error message
```

**Code in server.js:**
```javascript
else {
    sendJSONResponse(res, 404, {
        error: "not found",
        message: "The requested route does not exist"
    })
}
```

---

## Request/Response Examples

### Example 1: Get All Destinations

**Request:**
```bash
curl http://localhost:8000/api
```

**Response (Status: 200):**
```json
[
  {
    "name": "Waitomo Glowworm Caves",
    "location": "Waitomo",
    "country": "New Zealand",
    "continent": "Oceania",
    "is_open_to_public": true,
    "uuid": "550e8400-e29b-41d4-a716-446655440001",
    "details": [
      {
        "fun_fact": "The glowworms create a star-like effect on the cave ceiling using bioluminescence."
      },
      {
        "description": "A subterranean network of limestone caverns famous for its magical boat rides under twinkling glowworm-lit ceilings."
      }
    ]
  },
  // ... more destinations
]
```

---

### Example 2: Filter by Continent (Query Parameter)

**Request:**
```bash
curl "http://localhost:8000/api?continent=Asia"
```

**Response (Status: 200):**
```json
[
  {
    "name": "The Door to Hell",
    "location": "Darvaza",
    "country": "Turkmenistan",
    "continent": "Asia",
    "is_open_to_public": true,
    "uuid": "550e8400-e29b-41d4-a716-446655440002",
    "details": [
      {
        "fun_fact": "This fiery crater has been burning since 1971 after a drilling accident."
      },
      {
        "description": "A continuously burning gas crater in the Karakum Desert, captivating adventurous travelers with its otherworldly glow."
      }
    ]
  }
]
```

---

### Example 3: Filter by Continent (Path Parameter)

**Request:**
```bash
curl http://localhost:8000/api/continent/Africa
```

**Response (Status: 200):**
```json
[
  {
    "name": "Underwater Waterfall",
    "location": "Mauritius",
    "country": "Mauritius",
    "continent": "Africa",
    "is_open_to_public": true,
    "uuid": "550e8400-e29b-41d4-a716-446655440003",
    "details": [
      {
        "fun_fact": "This optical illusion is caused by sand and silt deposits under the water."
      },
      {
        "description": "An incredible illusion off the island's coast, appearing as if water cascades into a vast underwater abyss."
      }
    ]
  }
]
```

---

### Example 4: Filter by Country

**Request:**
```bash
curl "http://localhost:8000/api/country/New%20Zealand"
```

**Response (Status: 200):**
```json
[
  {
    "name": "Waitomo Glowworm Caves",
    "location": "Waitomo",
    "country": "New Zealand",
    "continent": "Oceania",
    // ... rest of destination
  }
]
```

---

### Example 5: Invalid Route

**Request:**
```bash
curl http://localhost:8000/api/invalid
```

**Response (Status: 404):**
```json
{
  "error": "not found",
  "message": "The requested route does not exist"
}
```

---

### Example 6: Multiple Query Filters

**Request:**
```bash
curl "http://localhost:8000/api?continent=Africa&is_open_to_public=true"
```

**Response (Status: 200):**
```json
[
  {
    "name": "Underwater Waterfall",
    "location": "Mauritius",
    "country": "Mauritius",
    "continent": "Africa",
    "is_open_to_public": true,
    // ... rest of destination
  }
]
```

---

## Key Learning Points

### 1. **The Request-Response Cycle**

Every HTTP request follows this pattern:
```
Client Request → Server receives → Server processes → Server responds → Client receives
```

In this project, I learnt:
- How client sends GET request to `/api?continent=Asia`
- How server receives and parses the URL
- How server filters the data based on query parameters
- How server sends JSON response with matching destinations
- How client receives and displays the data

---

### 2. **URL vs Query Parameters (Two Different Approaches)**

| Aspect | Path Parameters | Query Parameters |
|--------|-----------------|------------------|
| Format | `/api/continent/Asia` | `/api?continent=Asia` |
| Use Case | When filtering by primary identifiers | When filtering by optional criteria |
| Parsing | `split('/').pop()` | `URLSearchParams` |
| Function | `getDataByPathParams()` | `getDataByQueryParams()` |
| Standard | RESTful convention for resources | Standard for complex filtering |

**What I learnt:** Both achieve the same goal but with different semantics and use cases.

---



---

## Additional Learning Resources

### Concepts Covered:
- HTTP fundamentals
- REST API design
- Node.js core modules
- JavaScript async/await
- Array methods (filter, find)
- URL parsing
- JSON serialization
- CORS

### Further Learning:
1. **Add Error Handling**: Try-catch blocks for robust error management
2. **Implement Logging**: Console logs or logging library to track requests
3. **Add Rate Limiting**: Restrict API usage per client
4. **Create Unit Tests**: Test individual functions with a testing library
5. **Deploy to Cloud**: Host on Heroku, AWS, or DigitalOcean
6. **Add Authentication**: Implement API keys or JWT tokens
7. **Database Integration**: Connect to MongoDB, PostgreSQL, or MySQL
8. **API Documentation**: Use Swagger/OpenAPI for interactive docs

---

## 📝 Author & License

**Author:** Aditya Praveen

**Repository:** [Wild-Horizons on GitHub](https://github.com/adityaapraveen/Wild-Horizons)

**License:** ISC

---

## Contributing

Found a bug or want to improve the project? Feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---


---

## Conclusion

This project demonstrated that you don't need frameworks to build powerful APIs. Through building it, I gained knowledge to:

- Appreciate what frameworks provide
- Debug issues more effectively
- Build optimized solutions
- Learn new frameworks faster
- Contribute to open-source projects

**My Next Steps:**
- Extend this project with the suggested features
- Build another vanilla Node.js project
- Learn an API framework like Express or Fastify
- Deploy this API to the cloud

Happy coding! 🚀


