// Runs during deployment: loads the demo data only when the database has no
// users yet, so real data is never wiped by a redeploy.
import { PrismaClient } from "@prisma/client";

async function run() {
  const prisma = new PrismaClient();
  const users = await prisma.user.count();
  await prisma.$disconnect();

  if (users > 0) {
    console.log(`Database already has ${users} users — skipping seed.`);
    return;
  }
  console.log("Empty database — loading demo data…");
  await import("./seed");
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
