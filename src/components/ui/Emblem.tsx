import { cn } from "@/lib/utils";

type EmblemProps = {
  className?: string;
  tone?: "gold" | "ink";
};

export function Emblem({ className, tone = "gold" }: EmblemProps) {
  const stroke = tone === "gold" ? "currentColor" : "#2A2118";

  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("text-gold", className)}
      aria-hidden="true"
    >
      <circle cx="32" cy="32" r="30" stroke={stroke} strokeWidth="1.2" />
      <circle cx="32" cy="32" r="26" stroke={stroke} strokeWidth="0.6" opacity="0.7" />
      <path
        d="M32 14.5c-1.2 3.4-2.6 5.2-5.2 6.6 2.2.6 3.8 1.4 5.2 2.8 1.4-1.4 3-2.2 5.2-2.8C34.6 19.7 33.2 17.9 32 14.5Z"
        stroke={stroke}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M22 28.5c3.2-3.4 6.8-5 10-5s6.8 1.6 10 5c.4 3.6-.2 7.2-1.6 9.8-1.8 1.4-5.2 2.4-8.4 2.4s-6.6-1-8.4-2.4C22.2 35.7 21.6 32.1 22 28.5Z"
        stroke={stroke}
        strokeWidth="1.1"
        strokeLinejoin="round"
      />
      <path
        d="M26.5 41.5c1.6 3.2 3.4 5.2 5.5 6.5 2.1-1.3 3.9-3.3 5.5-6.5"
        stroke={stroke}
        strokeWidth="1.1"
        strokeLinecap="round"
      />
    </svg>
  );
}
