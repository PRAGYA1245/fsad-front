export default function PortalPageState({ title, message }) {
  return (
    <div className="panel">
      <h3 style={{ marginTop: 0 }}>{title}</h3>
      <p className="section-subtitle" style={{ marginBottom: 0 }}>
        {message}
      </p>
    </div>
  );
}
