const BAR_WIDTHS = [2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 3, 1, 2];

/**
 * Shared crisp SVG barcode graphic for the Access Pass & Ticket Stubs.
 */
export default function BarcodeGraphic({ className = 'h-8 w-28', opacity = 0.75 }) {
  let x = 0;
  const rects = BAR_WIDTHS.map((w, idx) => {
    const isBar = idx % 2 === 0;
    const item = isBar ? { x, w } : null;
    x += w + 1;
    return item;
  }).filter(Boolean);

  return (
    <svg
      viewBox={`0 0 ${x} 32`}
      fill="currentColor"
      aria-hidden="true"
      style={{ opacity }}
      className={className}
    >
      {rects.map((bar) => (
        <rect key={bar.x} x={bar.x} y={0} width={bar.w} height={32} rx={0.4} />
      ))}
    </svg>
  );
}
