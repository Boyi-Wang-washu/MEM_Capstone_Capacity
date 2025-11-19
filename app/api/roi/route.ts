import { NextRequest, NextResponse } from "next/server";
import { calcROI } from "@/lib/roi";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { tickets, minutes, wage, autoPct } = body;

    if (
      typeof tickets !== "number" ||
      typeof minutes !== "number" ||
      typeof wage !== "number" ||
      typeof autoPct !== "number"
    ) {
      return NextResponse.json(
        { error: "Invalid input types" },
        { status: 400 }
      );
    }

    const result = calcROI({ tickets, minutes, wage, autoPct });

    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: "Invalid request body" },
      { status: 400 }
    );
  }
}

