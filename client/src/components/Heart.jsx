/** Pixelated heart of worköholics. */
export default function Heart({ size = 18 }) {
  return (
    <svg
      className="heart"
      width={size}
      height={size}
      viewBox="0 0 22 20"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M19.8 2.5V0h-7.578v2.5H9.778V0H2.2v2.5H0V10h2.2v2.75h2.444V15H7.09v2.75h2.444V20h2.934v-2.25h2.444V15h2.444v-2.25H19.8V10H22V2.5h-2.2z" />
    </svg>
  );
}
