import { NextRequest } from "next/server";
import { icsFile, SESSIONS } from "@/app/lib/confirmation";

export function GET(req: NextRequest) {
  const course = req.nextUrl.searchParams.get("c") ?? "";
  if (!Object.hasOwn(SESSIONS, course)) return new Response("Introuvable", { status: 404 });
  return new Response(icsFile(course), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="nexo-skills-${course}.ics"`,
    },
  });
}
