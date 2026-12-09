// Hand-drawn style line art, drawn in code. All shapes use currentColor,
// so set the colour with a text-* class on the element.

const pen = {
  fill: 'none',
  stroke: 'currentColor',
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
}

/** A loose pen underline. Stretches to the width of its container. */
export function Underline({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 12" preserveAspectRatio="none" className={className}>
      <path {...pen} strokeWidth="2.5" vectorEffect="non-scaling-stroke" d="M2 8 C 40 3, 90 4, 130 6 S 185 9, 198 4" />
    </svg>
  )
}

/** A loose pen loop drawn around a word. */
export function Circle({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 80" preserveAspectRatio="none" className={className}>
      <path
        {...pen}
        strokeWidth="2"
        vectorEffect="non-scaling-stroke"
        d="M150 9 C 100 3, 24 8, 10 36 C 2 60, 60 74, 120 71 C 178 68, 198 48, 190 26 C 182 12, 150 6, 110 8"
      />
    </svg>
  )
}

/** A curved arrow pointing left and down. */
export function Arrow({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 80 50" className={className}>
      <path {...pen} strokeWidth="1.75" d="M76 6 C 60 2, 30 6, 12 38" />
      <path {...pen} strokeWidth="1.75" d="M6 28 L 12 40 L 24 34" />
    </svg>
  )
}

/** A browser window with a sketched page layout, and a phone beside it. */
export function SiteSketch({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 560 300" className={className}>
      <g {...pen} strokeWidth="1.6">
        {/* Browser window */}
        <path d="M22 18 C 150 15, 330 16, 432 19 C 434 100, 433 200, 431 278 C 300 281, 140 280, 24 279 C 21 200, 20 100, 22 18 Z" />
        <path d="M23 46 C 150 44, 300 45, 432 47" />
        <circle cx="40" cy="32" r="4.5" />
        <circle cx="56" cy="32" r="4.5" />
        <circle cx="72" cy="32" r="4.5" />
        <path d="M110 30 C 200 29, 300 30, 380 31 C 382 33, 381 35, 380 36 C 300 36, 200 36, 110 35 Z" />
        {/* Page: nav */}
        <path d="M46 70 C 70 69, 90 70, 104 70" strokeWidth="3" />
        <path d="M300 70 C 310 70, 320 70, 330 70 M342 70 C 352 70, 362 70, 372 70 M384 70 C 392 70, 400 70, 408 70" />
        {/* Page: headline and text */}
        <path d="M46 112 C 120 110, 190 111, 240 112" strokeWidth="5" />
        <path d="M46 132 C 110 131, 160 132, 200 132" strokeWidth="5" />
        <path d="M46 158 C 100 157, 170 158, 226 158 M46 172 C 100 171, 150 172, 196 172" />
        {/* Page: button */}
        <path d="M46 196 C 70 194, 96 195, 118 196 C 120 204, 120 212, 118 218 C 96 219, 70 219, 47 218 C 45 210, 45 202, 46 196 Z" />
        {/* Page: image placeholder */}
        <path d="M270 96 C 320 94, 370 95, 408 97 C 410 140, 409 190, 408 230 C 370 232, 320 231, 271 230 C 269 190, 269 140, 270 96 Z" />
        <path d="M272 98 L 406 228 M406 99 L 273 228" strokeWidth="1.2" />
        {/* Page: feature row */}
        <path d="M46 250 C 90 249, 130 250, 150 250 M176 250 C 220 249, 260 250, 280 250 M306 250 C 350 249, 390 250, 408 250" />
        {/* Phone */}
        <path d="M462 92 C 490 89, 520 90, 540 92 C 544 94, 546 98, 545 104 C 546 170, 546 230, 545 282 C 544 288, 540 292, 534 292 C 510 293, 486 293, 466 292 C 460 291, 457 287, 457 282 C 456 220, 456 160, 457 102 C 457 97, 459 93, 462 92 Z" />
        <path d="M490 102 C 497 101, 504 101, 512 102" />
        <path d="M470 128 C 490 127, 510 128, 528 128" strokeWidth="4" />
        <path d="M470 144 C 486 143, 500 144, 512 144" strokeWidth="4" />
        <path d="M470 164 C 490 163, 510 164, 532 164 M470 175 C 486 174, 500 175, 516 175" />
        <path d="M470 196 C 486 195, 502 196, 514 196 C 515 202, 515 207, 514 212 C 502 213, 486 213, 470 212 C 469 206, 469 201, 470 196 Z" />
        <path d="M470 232 C 490 231, 512 232, 532 232 C 533 250, 533 266, 532 278 C 512 279, 490 279, 470 278 C 469 262, 469 246, 470 232 Z" />
      </g>
      {/* A few stars */}
      <g {...pen} strokeWidth="1.3">
        <path d="M500 22 L 500 46 M488 34 L 512 34 M492 26 L 508 42 M508 26 L 492 42" />
        <path d="M8 120 L 8 132 M2 126 L 14 126" />
      </g>
    </svg>
  )
}

/** A paper envelope with a pencil, for the contact section. */
export function EnvelopeSketch({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 260 180" className={className}>
      <g {...pen} strokeWidth="1.6">
        <path d="M20 50 C 90 47, 170 48, 220 51 C 222 90, 222 130, 220 162 C 160 164, 80 164, 22 162 C 19 130, 19 90, 20 50 Z" />
        <path d="M21 52 C 70 90, 100 110, 120 112 C 140 112, 180 88, 219 53" />
        <path d="M22 160 C 60 128, 80 112, 96 104 M218 160 C 184 130, 162 114, 146 105" />
        {/* Pencil */}
        <path d="M150 30 L 236 4 L 242 18 L 156 44 Z" />
        <path d="M150 30 L 140 40 L 156 44" />
        <path d="M228 7 L 234 21" />
      </g>
      <g {...pen} strokeWidth="1.3">
        <path d="M40 22 L 40 36 M33 29 L 47 29" />
        <path d="M244 70 L 244 80 M239 75 L 249 75" />
      </g>
    </svg>
  )
}
