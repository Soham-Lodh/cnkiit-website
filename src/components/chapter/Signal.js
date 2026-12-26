// A family of cubic curves traces the same filament motif as the hero art.
export default function Signal() {
  return (
    <svg className="signal" viewBox="0 0 880 360" aria-hidden="true" fill="none">
      {Array.from({ length: 38 }, (_, i) => {
        const a = i / 37;
        return (
          <path
            key={i}
            pathLength={1}
            stroke="currentColor"
            strokeWidth={i % 8 === 0 ? 1.2 : 0.65}
            d={`M-20 ${312 - 142 * a} C150 ${197 - 264 * a}, 287 ${19 + 500 * a}, 511 ${160 + a * 67} S706 ${-73 + a * 382}, 930 ${68 + a * 97}`}
            style={{ animationDelay: i * 13 + "ms" }}
          />
        );
      })}
    </svg>
  );
}
