import React from "react";

export default function OkLogo({ className = "w-9 h-9" }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      role="img"
      aria-label="OK monogram"
      className={className}
    >
      <rect
        x="1"
        y="1"
        width="38"
        height="38"
        rx="6"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeOpacity="0.45"
      />
      <text
        x="20"
        y="25.5"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Inter, system-ui, sans-serif"
        fontSize="16"
        fontWeight="700"
        letterSpacing="-0.5"
      >
        OK
      </text>
    </svg>
  );
}
