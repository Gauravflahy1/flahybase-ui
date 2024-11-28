"use client";

export default function CircularProgressLoader({
  size = 26,
  strokeWidth = 8,
  color = "white",
}) {
  return (
    <div role="status" className="flex justify-center items-center">
      <svg
        aria-hidden="true"
        className="inline animate-spin"
        viewBox="0 0 100 100"
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
      >
        <circle
          cx="50"
          cy="50"
          r="45"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          strokeDasharray="283"
          strokeDashoffset="75"
          fill="none"
          className={`stroke-[${color}] animate-spin-slow`}
        />
      </svg>
    </div>
  );
}
