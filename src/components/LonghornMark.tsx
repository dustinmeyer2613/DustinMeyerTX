type LonghornMarkProps = {
  className?: string
}

export function LonghornMark({ className }: LonghornMarkProps) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M30.5 16.5c-1.8-5.4-6.8-9.2-13.6-9.6C11.2 6.6 6.4 8.8 3.2 13.2c2.8-.4 5.6.4 8.2 2.4 2.8 2.2 4.6 5.2 5.6 8.2"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M33.5 16.5c1.8-5.4 6.8-9.2 13.6-9.6 5.7-.3 10.5 1.9 13.7 6.3-2.8-.4-5.6.4-8.2 2.4-2.8 2.2-4.6 5.2-5.6 8.2"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M28.8 17.2c.9 2.2 2.2 3.3 3.2 3.3s2.3-1.1 3.2-3.3"
        stroke="currentColor"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  )
}
