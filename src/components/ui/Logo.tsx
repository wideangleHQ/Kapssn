import Image from "next/image";
import logoImg from "@/assets/Images/Logo/Final KAPSSN Logo - Trademark.png";

type Props = { variant?: "dark" | "light"; className?: string };

export function Logo({ variant = "dark", className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center ${
        variant === "light" ? "rounded-[var(--radius-md)] bg-white px-3 py-1.5" : ""
      } ${className}`}
    >
      <Image
        src={logoImg}
        alt="KAPSSN — End-to-End Educational Marketplace"
        priority
        className="h-9 w-auto object-contain sm:h-10"
      />
    </span>
  );
}
