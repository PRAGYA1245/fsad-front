import { NavLink } from "react-router-dom";
import SidebarProfile from "./SidebarProfile";

export default function Sidebar({
  brand = "ERP",
  items = [],
  activeItem = "Home",
  isCollapsed = false,
  userName,
  userMeta,
  profilePath,
}) {
  return (
    <aside className={`sidebar ${isCollapsed ? "collapsed" : ""}`}>
      <div className="brand-row">
        <div className="logo-box">🎓</div>
        {!isCollapsed ? <div className="brand-name">{brand}</div> : null}
      </div>

      <ul className="menu-list">
        {items.map((item) => (
          <li key={typeof item === "string" ? item : item.path}>
            {typeof item === "string" ? (
              <div className={`menu-item ${activeItem === item ? "active" : ""}`}>
                <div className="left">
                  <span className="dot-icon" />
                  {!isCollapsed ? <span>{item}</span> : null}
                </div>
                {!isCollapsed && activeItem === item ? <span>›</span> : null}
              </div>
            ) : (
              <NavLink
                to={item.path}
                end={item.end}
                className={({ isActive }) => `menu-item menu-link ${isActive ? "active" : ""}`}
              >
                <div className="left">
                  <span className="dot-icon" />
                  {!isCollapsed ? <span>{item.label}</span> : null}
                </div>
                {!isCollapsed ? <span>›</span> : null}
              </NavLink>
            )}
          </li>
        ))}
      </ul>

      <SidebarProfile
        isCollapsed={isCollapsed}
        userName={userName}
        userMeta={userMeta}
        profilePath={profilePath}
      />
    </aside>
  );
}
