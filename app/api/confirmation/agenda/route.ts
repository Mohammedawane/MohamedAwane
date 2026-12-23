import { NextRequest, NextResponse } from "next/server";
import { calendarLinks, icsFile, SESSIONS } from "@/app/lib/confirmation";

export function GET(req: NextRequest) {
  const course = req.nextUrl.searchParams.get("c") ?? "";
  if (!Object.hasOwn(SESSIONS, course)) return new Response("Introuvable", { status: 404 });
  // Default: open Google Agenda with every date. ?f=ics gives a file for other calendars.
  if (req.nextUrl.searchParams.get("f") !== "ics") return NextResponse.redirect(calendarLinks(course).calendar, 302);
  return new Response(icsFile(course), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="nexo-skills-${course}.ics"`,
    },
  });
}
