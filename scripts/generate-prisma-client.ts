
import {-exec } from "child_process";
import { promisify } from "util";

const execAsync = promisify(exec);

async function generatePrismaClient() {
  try {
    console.log("Generating Prisma client...");
    const { stdout, stderr } = await execAsync("npx prisma generate --schema=./prisma/schema.prisma");
    console.log("Prisma client generated successfully.");
    if (stdout) {
      console.log(stdout);
    }
    if (stderr) {
      console.error(stderr);
    }
  } catch (error) {
    console.error("Error generating Prisma client:", error);
    process.exit(1);
  }
}

generatePrismaClient();
