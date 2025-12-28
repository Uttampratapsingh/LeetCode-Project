# Fastify Microservice Codebase Documentation

This README explains the structure, flow, and purpose of every file, function, and key syntax in your Fastify-based microservice. It is designed to help you (or any developer) understand how the code works and how requests are processed.

---

## Project Structure

```
algocode-submission-service-fastify/
├── src/
│   ├── app.js
│   ├── controllers/
│   │   └── testController.js
│   ├── routes/
│   │   └── api/
│   │       ├── apiRoutes.js
│   │       └── v1/
│   │           ├── v1routes.js
│   │           └── test/
│   │               └── testRoutes.js
│   ├── services/
│   │   ├── servicePlugin.js
│   │   └── testService.js
```

---

## File-by-File Explanation & Flow

### 1. `src/app.js`
- **Purpose:** Main entry point for the Fastify app. Registers plugins, services, and routes.
- **Key Functions:**
  - `app(fastify, options)`: Registers CORS, service plugin, and API routes.
  - `module.exports = fastifyPlugin(app)`: Exports the app as a Fastify plugin.
- **Flow:**
  - CORS is enabled for cross-origin requests.
  - The service plugin is registered, making services available to routes/controllers.
  - API routes are registered under `/api`.

### 2. `src/services/servicePlugin.js`
- **Purpose:** Decorates Fastify with custom services.
- **Key Functions:**
  - `servicePlugin(fastify, options)`: Decorates Fastify with `testService`.
  - `module.exports = fastifyPlugin(servicePlugin)`: Exports as a Fastify plugin.
- **Flow:**
  - When registered, logs messages and attaches `testService` to Fastify instance.

### 3. `src/services/testService.js`
- **Purpose:** Contains business logic for test-related operations.
- **Key Functions:**
  - `pingCheck()`: Returns a simple string ('Pong from service').
  - `module.exports = { pingCheck }`: Exports the service functions.
- **Flow:**
  - Used by controllers to perform service logic.

### 4. `src/routes/api/apiRoutes.js`
- **Purpose:** Aggregates API versioned routes.
- **Key Functions:**
  - `apiPlugin(fastify, options)`: Registers v1 routes under `/v1`.
  - `module.exports = apiPlugin`: Exports the plugin.
- **Flow:**
  - All `/api/v1/*` routes are handled by v1routes.js.

### 5. `src/routes/api/v1/v1routes.js`
- **Purpose:** Aggregates v1-specific routes.
- **Key Functions:**
  - `v1Plugin(fastify, options)`: Registers test routes under `/test`.
  - `module.exports = v1Plugin`: Exports the plugin.
- **Flow:**
  - All `/api/v1/test/*` routes are handled by testRoutes.js.

### 6. `src/routes/api/v1/test/testRoutes.js`
- **Purpose:** Defines the actual HTTP endpoints for test operations.
- **Key Functions:**
  - `testRoute(fastify, options)`: Registers a GET `/ping` endpoint handled by `testController.pingRequest`.
  - `module.exports = testRoute`: Exports the route handler.
- **Flow:**
  - When a GET request is made to `/api/v1/test/ping`, it calls the controller.

### 7. `src/controllers/testController.js`
- **Purpose:** Handles HTTP requests for test routes.
- **Key Functions:**
  - `pingRequest(req, res)`: Calls `testService.pingCheck()` and returns the result as JSON.
  - `module.exports = { pingRequest }`: Exports the controller functions.
- **Flow:**
  - Receives the request, logs the service, calls the service, and sends the response.

---

## Request Flow (Example: `/api/v1/test/ping`)

1. **Client** sends a GET request to `/api/v1/test/ping`.
2. **Fastify** routes the request:
   - `app.js` → `apiRoutes.js` (prefix `/api`) → `v1routes.js` (prefix `/v1`) → `testRoutes.js` (prefix `/test`)
3. **testRoutes.js** matches `/ping` and calls `testController.pingRequest`.
4. **testController.js** calls `testService.pingCheck()` and sends the result as JSON.
5. **Response:** `{ data: "Pong from service" }`

---

## Key Concepts & Syntax

- **fastifyPlugin:** Used to wrap plugins for Fastify so they can be registered and decorated.
- **decorate:** Adds custom properties (like services) to the Fastify instance for use in routes/controllers.
- **register:** Used to add plugins, services, and routes to the Fastify app.
- **prefix:** Allows grouping of routes under a common path (e.g., `/api`, `/v1`, `/test`).
- **Controller-Service Pattern:** Controllers handle HTTP requests and delegate business logic to services.

---

## Summary Table

| File                          | Purpose/Role                                 |
|-------------------------------|----------------------------------------------|
| app.js                        | Main app setup, registers plugins/routes     |
| servicePlugin.js              | Decorates Fastify with custom services       |
| testService.js                | Business logic for test operations           |
| apiRoutes.js                  | Aggregates API versioned routes              |
| v1routes.js                   | Aggregates v1-specific routes                |
| testRoutes.js                 | Defines HTTP endpoints for test operations   |
| testController.js             | Handles HTTP requests for test routes        |

---

## How to Extend
- Add new services to `services/` and decorate in `servicePlugin.js`.
- Add new controllers to `controllers/` for new business logic.
- Add new routes in `routes/` and register them in the appropriate plugin file.

---

## How Everything Connects
- **app.js** is the entry point. It registers everything.
- **servicePlugin.js** makes services available everywhere.
- **apiRoutes.js** and **v1routes.js** organize routes by version and feature.
- **testRoutes.js** defines endpoints and calls controllers.
- **testController.js** uses services to process requests and send responses.

---

## Example Request Flow Diagram

```
Client → /api/v1/test/ping → testRoutes.js → testController.js → testService.js → Response
```

---

## Notes
- You do **not** need to use `fastifyPlugin` for route files, only for plugins/services.
- All business logic should go in services, not controllers.
- Controllers should be thin and only handle HTTP logic.

---

Feel free to extend this README as your codebase grows!
