/** The trio ring, drawn from the same geometry as the app icon. */
export function Mark({ size = 26 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden="true">
      <circle
        cx="50"
        cy="50"
        r="34"
        fill="none"
        stroke="var(--ember)"
        strokeWidth="13"
        strokeDasharray="55.2 16"
        transform="rotate(-90 50 50)"
      />
    </svg>
  );
}

/** The wordmark's own letterforms, so the name never depends on a webfont. */
export function Wordmark({ height = 15 }: { height?: number }) {
  return (
    <svg
      height={height}
      width={(height * 4954) / 704}
      viewBox="0 -696 4954 704"
      fill="currentColor"
      role="img"
      aria-label="Fitrybe"
    >
      <g transform="scale(1,-1)">
        <path d="M74 688H630V523H295V405H583V247H295V0H74Z" />
        <path transform="translate(687)" d="M84 0V688H305V0Z" />
        <path transform="translate(1096)" d="M470 512V0H249V512H23V688H695V512Z" />
        <path
          transform="translate(1838)"
          d="M594 288 747 0H499L377 251H295V0H74V688H495Q569 688 621.5 659.5Q674 631 700.5 582.5Q727 534 727 477Q727 414 693.0 363.0Q659 312 594 288ZM440 531H295V404H440Q466 404 484.0 422.5Q502 441 502 468Q502 495 484.0 513.0Q466 531 440 531Z"
        />
        <path transform="translate(2636)" d="M501 0H280V267L7 688H261L393 459H397L529 688H770L501 267Z" />
        <path
          transform="translate(3434)"
          d="M722 519Q722 392 607 359V355Q738 325 738 183Q738 129 711.5 87.5Q685 46 639.0 23.0Q593 0 538 0H74V688H532Q584 688 627.5 666.5Q671 645 696.5 606.0Q722 567 722 519ZM295 420H447Q469 420 483.5 435.5Q498 451 498 474V484Q498 506 483.0 521.5Q468 537 447 537H295ZM295 160H463Q485 160 499.5 175.5Q514 191 514 214V224Q514 247 499.5 262.5Q485 278 463 278H295Z"
        />
        <path transform="translate(4232)" d="M74 688H669V523H295V428H615V270H295V165H676V0H74Z" />
      </g>
    </svg>
  );
}
