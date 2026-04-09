export default function StatCard({ title, value, sub, valueClassName = "" }) {
  return (
    <div className="card stat-card">
      <div className="stat-title">{title}</div>
      <p className={`stat-value ${valueClassName}`.trim()}>{value}</p>
      {sub ? <div className="stat-sub">{sub}</div> : null}
    </div>
  );
}