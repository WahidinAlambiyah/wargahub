// Prisma v7 configuration
// Connection URLs are configured here, not in schema.prisma
import "dotenv/config";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: "prisma/schema.prisma",
  migrations: {
    path: "prisma/migrations",
  },
  datasource: {
    // Pooled connection for application queries (port 6543)
    url: process.env["DATABASE_URL"],
  },
});
