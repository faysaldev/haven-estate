import Image from "next/image";

interface BrandLogoProps {
  inverted?: boolean;
  className?: string;
}

export function BrandLogo({ inverted = false, className = "w-48" }: BrandLogoProps) {
  return (
    <Image
      src={inverted ? "/logo-white.svg" : "/logo.svg"}
      alt="Haven Estate"
      width={inverted ? 1423 : 1413}
      height={256}
      className={`h-auto max-w-full ${className}`}
      loading="eager"
      unoptimized
    />
  );
}

export function HavenLetters() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 927 210"
      preserveAspectRatio="none"
      fill="currentColor"
      className="h-full w-full"
    >
      <path d="M0 0h34v88h103V0h34v210h-34v-91H34v91H0Z" />
      <path
        fillRule="evenodd"
        d="M182 210 262 0h39l80 210h-37l-19-53h-88l-19 53Zm66-83h66L281 35Z"
      />
      <path d="M345 0h37l65 173L511 0h36l-81 210h-40Z" />
      <path d="M560 0h153v31H594v57h109v30H594v61h121v31H560Z" />
      <path d="M739 0h36l119 154V0h33v210h-35L772 56v154h-33Z" />
    </svg>
  );
}
