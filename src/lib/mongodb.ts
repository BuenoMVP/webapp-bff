import { MongoClient } from 'mongodb';
import { env } from '../config/env.ts';

const client = new MongoClient(env.mongoUri);
let connection: Promise<MongoClient> | undefined;

export async function connectToMongoDB() {
  if (!connection) {
    connection = client.connect().catch((error: unknown) => {
      connection = undefined;
      throw error;
    });
  }

  await connection;
  return client.db(env.mongoDatabase);
}

export async function closeMongoDB(): Promise<void> {
  if (connection) {
    await client.close();
    connection = undefined;
  }
}
