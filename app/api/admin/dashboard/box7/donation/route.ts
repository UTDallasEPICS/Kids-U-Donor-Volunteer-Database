export const dynamic = 'force-dynamic';
import prisma from "@/app/utils/db";
import { NextResponse } from "next/server";
export async function GET() {
  const avg = await prisma.donation.aggregate({
    _avg: { amount: true },
  });
  return NextResponse.json({ average: avg._avg.amount || 0 });
}
