export default function Header({
  portalTitle,
  userName,
  userMeta,
  isSidebarCollapsed,
  onToggleSidebar,
}) {
  return (
    <header className="top-header">
      <div className="header-title-row">
        <button className="sidebar-toggle" onClick={onToggleSidebar} type="button">
          {isSidebarCollapsed ? "☰" : "✕"}
        </button>
        <div className="portal-title">{portalTitle}</div>
      </div>
      <input className="search-box" placeholder="Search students, courses, or records..." />
      <div className="user-chip">
        <div>
          <div>{userName}</div>
          <div className="user-meta">{userMeta}</div>
        </div>
        <div className="avatar">👤</div>
      </div>
    </header>
  );
}