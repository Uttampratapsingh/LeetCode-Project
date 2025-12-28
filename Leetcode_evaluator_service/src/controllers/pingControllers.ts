// Importing the type `RequestHandler` from Express.
// This is a type-safe way to define middleware or route handler functions.
import { RequestHandler } from 'express'

// Define the `pingCheck` route handler.
// This is typically used as a health check endpoint (e.g., GET /ping).
// It ensures the server is up and responding.
export const pingCheck: RequestHandler = (_req, res): void => {
  // We don't need to use the request (`_req`) here, so it's prefixed with `_` to avoid linter warnings.
  
  // Respond with HTTP status 200 (OK) and a simple JSON message.
  res.status(200).json({ message: "Ping Check OK" })
}
