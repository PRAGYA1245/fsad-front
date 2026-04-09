export default function NoticeCard({ title, level }) {
  const levelClass = (level || "LOW").toLowerCase();

  return (
    <div className="notice-card">
      <span className={`notice-level ${levelClass}`}>{level}</span>
      <p>{title}</p>
    </div>
  );
}