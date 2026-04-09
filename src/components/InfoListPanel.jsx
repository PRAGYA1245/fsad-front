export default function InfoListPanel({ title, subtitle, items = [] }) {
  return (
    <div className="panel">
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      {subtitle ? <p className="section-subtitle">{subtitle}</p> : null}
      {items.map((item) => (
        <p key={`${title}-${item.label}`}>
          <strong>{item.label}</strong>
          {": "}
          {item.value}
        </p>
      ))}
    </div>
  );
}
