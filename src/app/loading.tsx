import { Logo } from "@/components/brand/Logo";

export default function Loading() {
  return (
    <div className="grid min-h-screen place-items-center bg-soft-cream px-6">
      <div className="flex flex-col items-center gap-8 text-center">
        <Logo href={null} variant="loading" priority sizes="220px" />
        <div
          aria-hidden="true"
          className="h-1 w-48 overflow-hidden rounded-full bg-mist-grey"
        >
          <div className="h-full w-2/3 rounded-full bg-[linear-gradient(90deg,#0E3F86,#E64545,#C8A25A)]" />
        </div>
      </div>
    </div>
  );
}
