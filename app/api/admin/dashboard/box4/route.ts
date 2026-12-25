export const dynamic = 'force-dynamic';
import prisma from "@/app/utils/db";
import { NextResponse } from "next/server";
export async function GET() {
  const now = new Date();
  const events = await prisma.event.findMany({
    where: {
      schedule: { gte: now },
    },
    orderBy: {
      schedule: "asc", // soonest first
    },
    take: 3,
  });
  return NextResponse.json(events);
}
