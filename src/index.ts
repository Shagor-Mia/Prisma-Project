import dotenv from "dotenv";
import app from "./app";
import { PrismaClient } from "@prisma/client";

dotenv.config();
const prisma = new PrismaClient();

const PORT = process.env.PORT || 5000;

async function main() {
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });

  // test connection
  await prisma.$connect();
  console.log("✅ Database connected");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
