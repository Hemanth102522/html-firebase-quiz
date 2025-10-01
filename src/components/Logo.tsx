import Link from "next/link";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2" aria-label="Kalam Dream Labs Home">
      <div className="flex items-center justify-center">
        <svg
          width="40"
          height="40"
          viewBox="0 0 100 100"
          className="rounded-md"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="blueGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" style={{ stopColor: "hsl(var(--primary))", stopOpacity: 0.8 }} />
              <stop offset="100%" style={{ stopColor: "hsl(var(--primary))", stopOpacity: 1 }} />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#blueGradient)" />
          <path
            d="M50 30 C 40 30, 35 40, 35 50 L 35 60 C 35 70, 40 75, 50 75 C 60 75, 65 70, 65 60 L 65 50 C 65 40, 60 30, 50 30 Z M 40 65 C 40 70, 45 75, 50 75 C 55 75, 60 70, 60 65 L 60 55 C 60 45, 55 40, 50 40 C 45 40, 40 45, 40 55 Z"
            fill="none"
            stroke="white"
            strokeWidth="2"
            transform="translate(0, -5)"
          />
          <path 
            d="M 35 52 Q 50 42, 65 52"
            fill="none"
            stroke="white"
            strokeWidth="2"
          />
        </svg>
      </div>
      <span className="text-xl font-headline text-primary leading-tight">
        <span className="font-bold">Kalam</span><br/><span className="font-bold">Dream Labs</span>
      </span>
    </Link>
  );
}
