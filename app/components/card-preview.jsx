export default function CardPreview({ children }) {
  return (
    <div
      aria-hidden="true"
      className="flex aspect-[16/10] items-center justify-center overflow-hidden rounded-card bg-tint transition-colors duration-300 group-hover:bg-tint-strong"
    >
      {children}
    </div>
  );
}
