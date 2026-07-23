import type { SVGProps } from "react";

/**
 * Lucide dropped brand/logo glyphs, so Instagram/Facebook are hand-drawn here
 * to match Lucide's 24x24 stroke style (round caps/joins, currentColor).
 */

export function InstagramIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.4" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function FacebookIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.75}
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M15.5 3h-2.2A4.3 4.3 0 0 0 9 7.3V10H6.8v3.2H9V21h3.4v-7.8h2.6l.5-3.2h-3.1V7.5c0-.9.5-1.5 1.5-1.5h1.6z" />
    </svg>
  );
}
