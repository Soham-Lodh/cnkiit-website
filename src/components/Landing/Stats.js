// Numbers are rendered at their final value on the server. The shared reveal
// observer in the template counts them up once they enter the viewport.
export default function Stats({ items }) {
  return (
    <section className="stats wrap" aria-label="Chapter in numbers">
      <div className="statsGrid" data-stagger>
        {items.map(({ value, suffix = "", label, note }) => (
          <div className="stat" key={label}>
            <strong>
              <span data-count={value}>{value}</span>
              {suffix && <b>{suffix}</b>}
            </strong>
            <span className="statLabel">{label}</span>
            {note && <small>{note}</small>}
          </div>
        ))}
      </div>
    </section>
  );
}
