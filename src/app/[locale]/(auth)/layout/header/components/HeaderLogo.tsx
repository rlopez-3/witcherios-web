import Link from "next/link";
import Image from "next/image";

export function HeaderLogo({ altText }: { altText: string }) {
  return (
    <div className="shrink-0 flex items-center lg:w-1/4">
      <Link href="/" className="flex items-center" aria-label={altText}>
        <Image
          src="/LOGO_SOMBRERO_SIN_FONDO.png"
          width={128}
          height={48}
          alt={altText}
          className="h-auto object-contain"
        />
      </Link>
    </div>
  );
}
