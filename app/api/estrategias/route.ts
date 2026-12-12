import { NextResponse } from "next/server";
import { getAllStrategies } from "@/lib/mdx";

export async function GET() {
  return NextResponse.json(getAllStrategies());
}
