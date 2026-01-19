import { cn } from "@/lib/utils";

export function Logo({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 100 100"
      xmlns="http://www.w3.org/2000/svg"
      className={cn("fill-current", className)}
    >
      <path
        d="M20 20 C20 10, 80 10, 80 50 C80 90, 20 90, 20 80 L20 20 Z"
        stroke="currentColor"
        strokeWidth="10"
        fill="none"
      />
      <polyline
        points="35,65 50,50 60,55 75,40"
        fill="none"
        stroke="currentColor"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
