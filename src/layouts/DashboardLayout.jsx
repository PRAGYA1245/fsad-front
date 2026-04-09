import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";

export default function DashboardLayout({
  children,
  brand,
  portalTitle,
  sidebarItems,
  activeItem,
  userName,
  userMeta,
}) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(() => {
    const savedValue = localStorage.getItem("dashboardSidebarCollapsed");
    return savedValue === "true";
  });

  useEffect(() => {
    localStorage.setItem("dashboardSidebarCollapsed", String(isSidebarCollapsed));
  }, [isSidebarCollapsed]);

  const basePath = sidebarItems?.[0]?.path || "";
  const profilePath = basePath ? `${basePath}/profile` : "/";

  return (
    <div className="dashboard-shell">
      <Sidebar
        brand={brand}
        items={sidebarItems}
        activeItem={activeItem}
        isCollapsed={isSidebarCollapsed}
        userName={userName}
        userMeta={userMeta}
        profilePath={profilePath}
      />
      <div className="layout-main">
        <Header
          portalTitle={portalTitle}
          userName={userName}
          userMeta={userMeta}
          isSidebarCollapsed={isSidebarCollapsed}
          onToggleSidebar={() => setIsSidebarCollapsed((previous) => !previous)}
        />
        <div className="content-wrap">{children}</div>
      </div>
    </div>
  );
}