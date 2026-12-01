// Lightweight SVG controls for installations without the optional icon package.
import React from "react";
const icon = (shape) =>
  function Icon({ size = 20, ...props }) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        {...props}
      >
        {shape}
      </svg>
    );
  };
export const Grid2X2 = icon(
  <>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <path d="M12 3v18M3 12h18" />
  </>,
);
export const Presentation = icon(
  <>
    <path d="M3 3h18v13H3zM12 16v5m-4 0 4-3 4 3" />
  </>,
);
export const Maximize = icon(<path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />);
export const ArrowLeft = icon(<path d="m12 5-7 7 7 7M5 12h15" />);
export const ArrowRight = icon(<path d="m12 5 7 7-7 7M19 12H4" />);
export const ArrowUpRight = icon(<path d="M6 18 18 6M7 6h11v11" />);
export const X = icon(<path d="m5 5 14 14M19 5 5 19" />);
export const Users = icon(
  <>
    <circle cx="9" cy="8" r="3" />
    <path d="M3 20v-2a6 6 0 0 1 12 0v2m1-15a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5" />
  </>,
);
export const BookOpen = icon(
  <path d="M12 6c-4-3-7-2-10-2v14c4-1 7 0 10 2 3-2 6-3 10-2V4c-3 0-6-1-10 2v14" />,
);
export const Clock = icon(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l4 2" />
  </>,
);
