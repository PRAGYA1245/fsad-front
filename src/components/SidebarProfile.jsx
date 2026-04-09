import { useNavigate } from "react-router-dom";
import { clearSession } from "../utils/utility";

export default function SidebarProfile({ isCollapsed, userName, userMeta, profilePath }) {
  const navigate = useNavigate();

  const handleProfile = () => {
    navigate(profilePath || "/");
  };

  const handleLogout = () => {
    clearSession();
    navigate("/");
  };

  return (
    <div className={`sidebar-profile ${isCollapsed ? "collapsed" : ""}`}>
      <div className="sidebar-profile-avatar">👤</div>
      {!isCollapsed ? (
        <>
          <button className="sidebar-profile-main" type="button" onClick={handleProfile}>
            <div className="sidebar-profile-text">
              <div className="sidebar-profile-name">{userName}</div>
              <div className="sidebar-profile-meta">{userMeta}</div>
            </div>
          </button>
          <div className="sidebar-profile-actions">
            <button className="sidebar-action-btn" type="button" onClick={handleProfile}>
              Profile
            </button>
            <button className="sidebar-logout" type="button" onClick={handleLogout}>
              Logout
            </button>
          </div>
        </>
      ) : (
        <>
          <button className="sidebar-action-btn collapsed" type="button" onClick={handleProfile}>
            👤
          </button>
          <button className="sidebar-logout collapsed" type="button" onClick={handleLogout}>
            ↩
          </button>
        </>
      )}
    </div>
  );
}
