import { NextResponse } from "next/server";
import { generatePlan } from "@/lib/generatePlan";

export async function POST(request: Request) {
  const { subject } = await request.json();

  if (!subject || typeof subject !== "string") {
    return NextResponse.json({ error: "Subject is required" }, { status: 400 });
  }

  const plan = generatePlan(subject);
  return NextResponse.json(plan);
}
