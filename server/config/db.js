import mongoose from 'mongoose';

let mongoConnected = false;

export async function connectDB() {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn('[DB] MONGODB_URI not set  using local JSON store fallback (server/data/store.json).');
    mongoConnected = false;
    return false;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 1500,
    });
    mongoConnected = true;
    console.log(`[DB] Connected to MongoDB: ${mongoose.connection.host}`);
    return true;
  } catch (err) {
    mongoConnected = false;
    console.warn(`[DB] MongoDB unavailable (${err.message})  using local JSON store fallback (server/data/store.json).`);
    return false;
  }
}

export function isMongoConnected() {
  return mongoConnected && mongoose.connection.readyState === 1;
}
