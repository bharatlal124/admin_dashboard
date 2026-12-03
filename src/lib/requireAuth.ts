import { NextRequest } from "next/server";
import { verifyToken } from "@/lib/auth";

export async function isAuthed(req: NextRequest) {
  const token = req.cookies.get("token")?.value;
  return !!token && !!(await verifyToken(token));
}