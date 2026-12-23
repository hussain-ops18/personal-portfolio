import mongoose from 'mongoose';

/**
 * Connect to MongoDB using the provided connection string.
 */
export async function connectDB(uri = process.env.MONGO_URI) {
  if (!uri) {
    throw new Error('MONGO_URI environment variable is not configured.');
  }
  const conn = await mongoose.connect(uri);
  return conn;
}
