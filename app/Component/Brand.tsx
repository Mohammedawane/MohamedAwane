import Image from "next/image";

/** Logo, name and slogan. Used on every page so the brand stays identical. */
export default function Brand({ lang }: { lang: string }) {
  return (
    <a href={`/${lang}`} className="group flex items-center gap-3">
      <Image
        src="/logo-icon.png"
        alt=""
        width={44}
        height={32}
        priority
        className="h-8 w-auto transition-transform duration-300 group-hover:scale-110"
      />
      <span className="flex flex-col leading-none">
        <span className="text-sm font-bold tracking-tight text-gray-900">
          Nexo <span className="text-blue-700">Skills</span>
        </span>
        <span className="mt-0.5 hidden text-[9px] tracking-widest text-gray-500 sm:block">
          CONNECT TO YOUR NEXT LEVEL
        </span>
      </span>
    </a>
  );
}
