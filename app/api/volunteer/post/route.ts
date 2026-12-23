import { NextRequest, NextResponse } from "next/server";
// Create
import prisma from "@/app/utils/db";
export async function POST(req: NextRequest) {
  try {
    const body = req.json();

    return NextResponse.json(
      {
        message: "POST REQUEST",
        receivedData: body,
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("POST ERROR:", error);
  }
}
