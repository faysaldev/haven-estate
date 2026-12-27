import { BrandLogo } from "./BrandLogo";

export default function Preloader() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[9999] grid place-items-center bg-white motion-reduce:hidden motion-safe:animate-[haven-intro_700ms_ease-out_forwards]"
    >
      <BrandLogo className="w-64 sm:w-80" />
    </div>
  );
}
