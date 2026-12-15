import Link from "next/link";
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <Link href="/" aria-label="Ccentrik home" className={`brand-logo inline-flex shrink-0 items-center ${className}`}>
      <span
        role="img"
        aria-label="Ccentrik"
        className="block h-12 w-auto sm:h-14"
        style={{
          aspectRatio: "1487 / 970",
          backgroundColor: "#2262B7",
          mask: "url('/ccentrik-leaf-logo.png') center / contain no-repeat",
          WebkitMask: "url('/ccentrik-leaf-logo.png') center / contain no-repeat",
        }}
      />
    </Link>
  );
}
