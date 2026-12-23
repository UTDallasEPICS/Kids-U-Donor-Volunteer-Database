export const dynamic = 'force-dynamic';
import prisma from "@/app/utils/db";
import { NextResponse } from "next/server";
export async function GET() {
  const count = await prisma.grant.count({
    where: {
      status: {
        equals: "pending",
      },
    },
  });
  return NextResponse.json({ total: count });
}
