export const dynamic = 'force-dynamic';
// app/api/admin/dashboard/box8/route.ts
import prisma from "@/app/utils/db";
import { NextResponse } from "next/server";
const FUNDRAISING_GOAL = 5000;

export async function GET() {
  const result = await prisma.donation.aggregate({
    _sum: { amount: true },
  });
  const raised = result._sum.amount ?? 0;
  return NextResponse.json({ raised, goal: FUNDRAISING_GOAL });
}
