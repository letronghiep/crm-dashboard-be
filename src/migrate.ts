import { mongoMigrateCli } from 'mongo-migrate-ts';
import * as path from 'path';

mongoMigrateCli({
  uri: process.env.MONGO_URI || 'mongodb://localhost:27017',
  database: process.env.MONGO_DB || 'crm-dashboard',
  migrationsDir: path.resolve(__dirname, './migrations'),
  migrationsCollection: 'migrations_collection',
});