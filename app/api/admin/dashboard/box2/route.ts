export const dynamic = 'force-dynamic';
// BOX 2: Total Donor Count

import prisma from "@/app/utils/db";
import { NextResponse } from "next/server";
export async function GET() {
  const count = await prisma.donor.count();
  return NextResponse.json({ total: count });
}
