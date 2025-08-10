import { defineConfig } from "drizzle-kit";
 
export default defineConfig({
  schema: "./configs/schema.js",
  out: "./drizzle",
  dialect: 'postgresql',
  dbCredentials: {
    url: 'postgresql://neondb_owner:npg_lCQsS3TG8ZKp@ep-small-cake-a1b7tt4o.ap-southeast-1.aws.neon.tech/neondb?sslmode=require&channel_binding=require',
  }
});