export default function Logo({ dark = false }: { dark?: boolean }) {
  return (
    <a href="#top" className="flex items-center gap-2.5" aria-label="Whitepace home">
      {/* Whitepace logo mark: overlapping rounded shapes */}
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" aria-hidden="true">
        <path
          d="M17 3 31 11v12L17 31 3 23V11L17 3Z"
          fill={dark ? '#043873' : '#FFFFFF'}
          fillOpacity={dark ? '1' : '0.95'}
        />
        <path
          d="M17 9.5 25.5 14.5v9L17 28.5 8.5 23.5v-9L17 9.5Z"
          fill="#4F9CF9"
        />
        <circle cx="17" cy="19" r="3.2" fill="#FFE492" />
      </svg>
      <span
        className={`text-[28px] font-bold leading-none tracking-tight ${
          dark ? 'text-navy' : 'text-white'
        }`}
      >
        whitepace
      </span>
    </a>
  )
}
