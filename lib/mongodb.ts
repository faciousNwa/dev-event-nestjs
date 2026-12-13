import mongoose, { Mongoose } from "mongoose";

/**
 * Shape of the cached mongoose connection object stored on the global scope.
 * Prevents creating multiple database connections during Next.js hot reloads
 * in development, where the server may restart on every file change.
 */
interface MongooseCache {
  conn: Mongoose | null;
  promise: Promise<Mongoose> | null;
}

/**
 * Augments the global NodeJS type so TypeScript recognizes `global.mongoose`.
 * Without this declaration, TypeScript would report a property-not-found error
 * when accessing `global.mongoose`.
 */
declare global {
  // eslint-disable-next-line no-var
  var mongoose: MongooseCache | undefined;
}

/**
 * MongoDB connection URI from environment variables.
 * Required to establish the database connection.
 */
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  throw new Error(
    "Please define the MONGODB_URI environment variable inside .env.local",
  );
}

/**
 * Cached connection state. Persists across module reloads in development
 * because the global object is not reset by Next.js hot reloading.
 * Initialized once and reused on subsequent calls to `dbConnect`.
 */
const cached: MongooseCache = global.mongoose || {
  conn: null,
  promise: null,
};

if (!global.mongoose) {
  global.mongoose = cached;
}

/**
 * Establishes (or reuses) a Mongoose connection to MongoDB.
 *
 * Uses a global cache to ensure only one connection is active at a time.
 * This is critical in Next.js development, where the server may restart
 * on every file change and otherwise create a new connection per request.
 *
 * @returns A promise that resolves to the connected Mongoose instance.
 * @throws {Error} If the connection to MongoDB fails.
 */
async function dbConnect(): Promise<Mongoose> {
  // Return the existing connection if one is already established
  if (cached.conn) {
    return cached.conn;
  }

  // Start a new connection only if one isn't already in progress
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI!)
      .then((instance) => instance);
  }

  try {
    // Wait for the in-progress connection to resolve
    cached.conn = await cached.promise;
  } catch (error) {
    // Reset the promise on failure so the next call can retry
    cached.promise = null;
    throw error;
  }

  return cached.conn;
}

export default dbConnect;
