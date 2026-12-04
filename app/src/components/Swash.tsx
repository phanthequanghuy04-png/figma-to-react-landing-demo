/**
 * Yellow hand-drawn style underline used under key words in Whitepace
 * headings (the Figma file underlines words like "whitepace" and
 * "Project Management" with a yellow swash).
 */
export default function Swash({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`absolute left-0 -bottom-1 h-[10px] w-full ${className}`}
      viewBox="0 0 200 12"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path
        d="M3 9 C 60 3, 140 3, 197 8"
        fill="none"
        stroke="#FFE492"
        strokeWidth="5"
        strokeLinecap="round"
      />
    </svg>
  )
}
