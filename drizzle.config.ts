
import { defineConfig } from 'drizzle-kit';

export default defineConfig({
  out: './app/drizzle/',
  schema: './app/drizzle/schema.ts',
  dialect: 'mysql',
  dbCredentials: {
    url: process.env.DATABASE_URL!,
  },
});
