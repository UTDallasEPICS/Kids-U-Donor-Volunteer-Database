import { PrismaClient, Role } from "@prisma/client";
import bcrypt from "bcryptjs";
import {
  QA_ADMIN_EMAIL,
  QA_SUPER_ADMIN_EMAIL,
  QA_VOLUNTEER_EMAIL,
  SEED_ENV_PASSWORD_KEYS,
} from "./qa_personas";

const ALLOWED_SEED_ENVS = new Set(["local", "stage"]);

function getSeedEnv(): string {
  return (process.env.SEED_ENV ?? "local").trim().toLowerCase();
}

function requireSeedPassword(envKey: string): string {
  const value = process.env[envKey];
  if (!value || value.length === 0) {
    throw new Error(
      `Missing ${envKey}. Set it in .env when SEED_ENV is local or stage (see .env.example).`,
    );
  }
  return value;
}

async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

async function upsertVerifiedUser(
  prisma: PrismaClient,
  params: {
    email: string;
    role: Role;
    passwordHash: string;
    firstName: string;
    lastName: string;
    phoneNumber?: string;
  },
) {
  const { email, role, passwordHash, firstName, lastName, phoneNumber } = params;

  let person = await prisma.person.findUnique({ where: { emailAddress: email } });
  if (!person) {
    person = await prisma.person.create({
      data: {
        firstName,
        lastName,
        emailAddress: email,
        phoneNumber: phoneNumber ?? null,
      },
    });
  } else {
    await prisma.person.update({
      where: { id: person.id },
      data: { firstName, lastName, phoneNumber: phoneNumber ?? person.phoneNumber },
    });
  }

  await prisma.user.upsert({
    where: { email },
    create: {
      email,
      password: passwordHash,
      role,
      personId: person.id,
      verified: true,
      emailVerified: new Date(),
      verificationToken: null,
      verificationExpiry: null,
      twoFactorEnabled: false,
      twoFactorCode: null,
      twoFactorExpiry: null,
      deletedAt: null,
    },
    update: {
      password: passwordHash,
      role,
      personId: person.id,
      verified: true,
      emailVerified: new Date(),
      verificationToken: null,
      verificationExpiry: null,
      twoFactorEnabled: false,
      twoFactorCode: null,
      twoFactorExpiry: null,
      deletedAt: null,
    },
  });

  return person;
}

async function ensureVolunteerProfile(
  prisma: PrismaClient,
  personId: string,
  email: string,
  firstName: string,
  lastName: string,
) {
  const existing = await prisma.volunteer.findFirst({
    where: { emailAddress: email },
  });

  if (existing) {
    if (!existing.personId) {
      await prisma.volunteer.update({
        where: { id: existing.id },
        data: { personId, isDeleted: false },
      });
    }
    return existing;
  }

  return prisma.volunteer.create({
    data: {
      firstName,
      lastName,
      emailAddress: email,
      phoneNumber: "555-0100",
      addressLine: "1 QA Test Way",
      city: "Dallas",
      state: "TX",
      zipCode: "75201",
      registration: true,
      personId,
      volunteerApplicationStatus: "APPROVED",
      volunteerApplicationCompleted: true,
    },
  });
}

async function ensureSuperAdminProfile(prisma: PrismaClient, personId: string) {
  await prisma.superAdmin.upsert({
    where: { personId },
    create: { personId },
    update: {},
  });
}

export async function seedQaUsers(prisma: PrismaClient) {
  const seedEnv = getSeedEnv();

  if (!ALLOWED_SEED_ENVS.has(seedEnv)) {
    console.log(`Skipping QA user seed (SEED_ENV=${seedEnv}; only local and stage).\n`);
    return;
  }

  console.log(`Seeding QA personas (SEED_ENV=${seedEnv})...\n`);

  const volunteerPassword = await hashPassword(
    requireSeedPassword(SEED_ENV_PASSWORD_KEYS.volunteer),
  );
  const adminPassword = await hashPassword(
    requireSeedPassword(SEED_ENV_PASSWORD_KEYS.admin)
  );
  const superAdminPassword = await hashPassword(
    requireSeedPassword(SEED_ENV_PASSWORD_KEYS.superAdmin),
  );

  const volunteerPerson = await upsertVerifiedUser(prisma, {
    email: QA_VOLUNTEER_EMAIL,
    role: "VOLUNTEER",
    passwordHash: volunteerPassword,
    firstName: "QA",
    lastName: "Volunteer",
    phoneNumber: "555-0101",
  });
  await ensureVolunteerProfile(
    prisma,
    volunteerPerson.id,
    QA_VOLUNTEER_EMAIL,
    "QA",
    "Volunteer",
  );
  console.log(`  QA volunteer: ${QA_VOLUNTEER_EMAIL}`);

  await upsertVerifiedUser(prisma, {
    email: QA_ADMIN_EMAIL,
    role: "ADMIN",
    passwordHash: adminPassword,
    firstName: "QA",
    lastName: "Admin",
    phoneNumber: "555-0102",
  });
  console.log(`  QA admin: ${QA_ADMIN_EMAIL}`);

  const superPerson = await upsertVerifiedUser(prisma, {
    email: QA_SUPER_ADMIN_EMAIL,
    role: "SUPER_ADMIN",
    passwordHash: superAdminPassword,
    firstName: "QA",
    lastName: "SuperAdmin",
    phoneNumber: "555-0103",
  });
  await ensureSuperAdminProfile(prisma, superPerson.id);
  console.log(`  QA super admin: ${QA_SUPER_ADMIN_EMAIL}`);

  console.log("");
}
