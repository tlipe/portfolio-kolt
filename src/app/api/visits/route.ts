import { NextRequest, NextResponse } from "next/server";

const globalForVisits = globalThis as typeof globalThis & {
  __projectVisits?: Map<string, number>;
};

const visits = globalForVisits.__projectVisits ?? new Map<string, number>();
globalForVisits.__projectVisits = visits;

const getTotal = (projectId: string) => visits.get(projectId) ?? 0;

export const GET = (request: NextRequest) => {
  const projectId = request.nextUrl.searchParams.get("projectId") ?? "";
  const total = getTotal(projectId);
  return NextResponse.json({ projectId, total });
};

export const POST = async (request: NextRequest) => {
  const body = (await request.json()) as { projectId?: string };
  const projectId = body.projectId ?? "";
  const total = getTotal(projectId) + 1;
  visits.set(projectId, total);
  return NextResponse.json({ projectId, total });
};
