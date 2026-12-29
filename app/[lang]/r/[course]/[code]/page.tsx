import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { hasLocale } from "../../../dictionaries";
import Brand from "@/app/Component/Brand";
import ConfirmAnswer from "@/app/Component/ConfirmAnswer";
import { calendarLinks, isShortCode, SESSIONS } from "@/app/lib/confirmation";

type Props = { params: Promise<{ lang: string; course: string; code: string }> };

// Short personal link sent on WhatsApp: /r/iso-22000/<code>. Title and
// description are what WhatsApp shows in the link preview.
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { course } = await params;
  if (!Object.hasOwn(SESSIONS, course)) return {};
  const title = "Serez-vous présent(e) ? Répondez OUI ou NON";
  const description = `Première séance${SESSIONS[course].paid ? "" : " gratuite"}, ${SESSIONS[course].firstDay} : formation ${SESSIONS[course].title}.`;
  return {
    title,
    description,
    robots: { index: false, follow: false },
    openGraph: { title, description, siteName: "Nexo Skills", locale: "fr_FR", type: "website" },
  };
}

export default async function ShortAnswerPage({ params }: Props) {
  const { lang, course, code } = await params;
  if (!hasLocale(lang) || !Object.hasOwn(SESSIONS, course) || !isShortCode(code)) notFound();

  return (
    <main className="min-h-screen bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto max-w-2xl px-5 py-3">
          <Brand lang={lang} />
        </div>
      </header>
      <div className="mx-auto max-w-2xl px-5 py-12">
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm md:p-8">
          <ConfirmAnswer
            course={course}
            email=""
            signature=""
            askEmail={false}
            answer={null}
            code={code}
            title={SESSIONS[course].title}
            paid={SESSIONS[course].paid}
            firstDay={SESSIONS[course].firstDay}
            calendar={calendarLinks(course).calendar}
          />
        </div>
      </div>
    </main>
  );
}
