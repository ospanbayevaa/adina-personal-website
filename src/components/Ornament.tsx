interface OrnamentProps {
  className?: string;
}

// Kazakh "koshkar-muyiz" (ram's horns) motif, drawn as a thin repeating SVG.
export function Ornament({ className = '' }: OrnamentProps) {
  return (
    <div
      role="presentation"
      className={`flex items-center justify-center overflow-hidden py-2 ${className}`}
    >
      <svg
        width="220"
        height="20"
        viewBox="0 0 220 20"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="text-ink-300 dark:text-ink-600"
        aria-hidden="true"
      >
        {[0, 44, 88, 132, 176].map((x) => (
          <path
            key={x}
            d={`M${x + 4},15 C${x + 4},7 ${x + 12},5 ${x + 16},9 C${x + 20},13 ${x + 18},17 ${x + 14},17 M${x + 40},15 C${x + 40},7 ${x + 32},5 ${x + 28},9 C${x + 24},13 ${x + 26},17 ${x + 30},17`}
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}

// Full-page ornament version for the 404 page.
export function OrnamentLarge() {
  return (
    <div role="presentation" className="flex justify-center text-ink-300 dark:text-ink-600">
      <svg
        width="320"
        height="48"
        viewBox="0 0 320 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {[0, 64, 128, 192, 256].map((x) => (
          <path
            key={x}
            d={`M${x + 8},36 C${x + 8},16 ${x + 28},12 ${x + 36},21 C${x + 44},30 ${x + 40},40 ${x + 32},40 M${x + 96},36 C${x + 96},16 ${x + 76},12 ${x + 68},21 C${x + 60},30 ${x + 64},40 ${x + 72},40`}
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
        ))}
      </svg>
    </div>
  );
}

// Divider placed between sections; wraps Ornament with section spacing.
export function SectionDivider() {
  return (
    <div className="container-ed">
      <Ornament />
    </div>
  );
}
