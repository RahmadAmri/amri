export function Mark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 50 40"
      className={className}
      aria-hidden="true"
      fill="currentColor"
    >
      <path
        fillRule="evenodd"
        transform="translate(3) skewX(-6)"
        d="M2 5h12c6.4 0 10.5 3.7 10.5 9.5 0 4.2-2.1 7.2-6.1 8.8l4.1 6.1L32 5h5.6L47 35h-6.4l-1.9-6.6H29L26.4 35h-6.9l-7.2-10.6H8V35H2V5Zm6 5.6v8.3h5.5c3.4 0 5-1.4 5-4.2 0-2.7-1.6-4.1-5-4.1H8Zm23 12.6h6.3L34.6 13 31 23.2Z"
      />
    </svg>
  );
}
