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
