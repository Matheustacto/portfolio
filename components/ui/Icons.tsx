export type IconName = "linkedin" | "whatsapp" | "email" | "down";

const paths: Record<IconName, string> = {
  linkedin: "M4 3h16a1 1 0 0 1 1 1v16a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1zM8 10v7M8 7v.01M12 17v-7M12 13a2.5 2.5 0 0 1 5 0v4",
  whatsapp: "M3 21l1.6-4.7A9 9 0 1 1 7.7 19.4zM9 8.5c0 3.5 3 6.5 6.5 6.5l1-1.8-2.3-1-1 1c-1.2-.5-2.4-1.7-2.9-2.9l1-1-1-2.3z",
  email: "M3 5h18v14H3zM3 6l9 7 9-7",
  down: "M6 6l6 6 6-6M6 13l6 6 6-6",
};

export function Icon({ name, size = 28 }: { name: IconName; size?: number }) {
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
    >
      <path d={paths[name]} />
    </svg>
  );
}
