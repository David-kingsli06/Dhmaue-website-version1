/** Design Haus Medy monogram, redrawn as vectors from the studio's logo file. */
export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="413 369 356 356" fill="currentColor" className={className} aria-hidden="true">
      <path d="M414 441V370H768V441H746V389H435V441ZM414 652V723H768V652H746V703H435V652ZM414 465H435V627H414ZM440 465H470A81 81 0 0 1 470 627H440V606H470A60 60 0 0 0 470 486H440ZM440 536H524Q527 546 524 557H440ZM555 536H578V465H599V627H578V557H554Q556 546 555 536ZM603 465 679 546 768 465V627H746V514L678 577 603 497Z" />
    </svg>
  );
}

export function Arrow({ className = "size-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className={className} aria-hidden="true">
      <path d="M3 12h18M14 5l7 7-7 7" />
    </svg>
  );
}
