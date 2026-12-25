import 'dotenv/config'
import { PrismaClient } from './generated/client'
import { PrismaBetterSqlite3 } from '@prisma/adapter-better-sqlite3'
import { seedMockLocations } from "./seed/add_mock_locations";
import { seedMockVolunteerData } from "./seed/add_mock_data";
import { seedVolunteerApplications } from "./seed/add_application";
import { seedBackgroundChecks } from "./seed/add_bgc_mock_data";
import { seedAttendanceLogs } from "./seed/add_logs";
import { seedQaUsers } from "./seed/add_qa_users";
import { getSeedEnv, isDemoSeedAllowed } from "./seed/seed_env";

const adapter = new PrismaBetterSqlite3({
  url: `${process.env.DATABASE_URL}`,
})

const prisma = new PrismaClient({ adapter })

async function main() {
  const seedEnv = getSeedEnv();
  console.log(`Starting database seed flow (SEED_ENV=${seedEnv})...\n`);

  if (isDemoSeedAllowed()) {
    await seedMockLocations(prisma);
    await seedMockVolunteerData(prisma);
    await seedVolunteerApplications(prisma);
    await seedBackgroundChecks(prisma);
    await seedAttendanceLogs(prisma);
    await seedQaUsers(prisma);
  } else {
    console.log(`Skipping demo fixture seed (SEED_ENV=${seedEnv}; only local and stage).\n`);

    /** 
     * @todo Add super-admin seeding for production 
     */
  }

  console.log("\nDatabase seed flow completed.");
}

main()
  .catch((error) => {
    console.error("Seed flow failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });