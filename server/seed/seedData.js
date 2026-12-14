import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from '../config/db.js';
import { seedDatabaseIfEmpty } from '../data/repository.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.resolve(__dirname, '../../.env') });
dotenv.config({ path: path.resolve(__dirname, '../.env') });

async function run() {
  await connectDB();
  await seedDatabaseIfEmpty();
  console.log('[Seed] Completed.');
  process.exit(0);
}

run();
