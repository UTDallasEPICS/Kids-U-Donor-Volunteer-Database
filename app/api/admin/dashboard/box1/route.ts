export const dynamic = 'force-dynamic';
// BOX 1: Total Volunteer Count

import prisma from "@/app/utils/db";
import { NextResponse } from "next/server";
export async function GET() {
  const count = await prisma.volunteer.count({
    where: { isDeleted: false },
  });
  return NextResponse.json({ total: count });
}
