export const dynamic = 'force-dynamic';
import prisma from "@/app/utils/db";
import { NextResponse } from "next/server";
export async function GET() {
  const totals = await prisma.volunteerAttendance.aggregate({
    _sum: {
      hoursWorked: true,
    },
  });

  return NextResponse.json({ total: totals._sum.hoursWorked ?? 0 });
}
