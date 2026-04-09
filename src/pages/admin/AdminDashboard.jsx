import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import DataTable from "../../components/DataTable";
import NoticeCard from "../../components/NoticeCard";
import PortalPageState from "../../components/PortalPageState";
import { ADMIN_SIDEBAR_ITEMS } from "../../constants/sidebarItems";
import usePortalContent from "../../hooks/usePortalContent";

export default function AdminDashboard() {
  const { session, data, loading, error } = usePortalContent("admin", "dashboard");

  return (
    <DashboardLayout
      brand={data?.brand ?? "ERP"}
      portalTitle={data?.portalTitle ?? "Admin Control Panel"}
      sidebarItems={ADMIN_SIDEBAR_ITEMS}
      activeItem="Home"
      userName={data?.userName ?? session?.userName ?? "Admin"}
      userMeta={data?.userMeta ?? session?.userMeta ?? ""}
    >
      {loading ? (
        <PortalPageState
          title="Loading admin dashboard"
          message="Fetching institutional metrics from the Spring Boot backend."
        />
      ) : error ? (
        <PortalPageState title="Unable to load admin dashboard" message={error} />
      ) : (
        <>
          <h2 className="section-title">{data.title}</h2>
          <p className="section-subtitle">{data.subtitle}</p>

          <div className="row" style={{ marginBottom: 14 }}>
            <span />
            <div className="row">
              {data.actions.map((action) => (
                <button
                  key={action.label}
                  className={action.variant === "primary" ? "btn primary" : "btn"}
                  type="button"
                >
                  {action.label}
                </button>
              ))}
            </div>
          </div>

          <div className="stat-grid">
            {data.stats.map((item) => (
              <StatCard key={item.title} title={item.title} value={item.value} sub={item.sub} />
            ))}
          </div>

          <div className="split">
            <div className="panel">
              <div className="row" style={{ marginBottom: 8 }}>
                <div>
                  <h3 style={{ margin: 0 }}>{data.recentActivity.title}</h3>
                  <p className="section-subtitle">
                    Monitor the latest access and changes within the system.
                  </p>
                </div>
                {data.recentActivity.linkLabel ? (
                  <button className="btn" type="button">
                    {data.recentActivity.linkLabel}
                  </button>
                ) : null}
              </div>
              <DataTable
                columns={data.recentActivity.columns}
                rows={data.recentActivity.rows}
              />
            </div>

            <div className="panel">
              <h3 style={{ marginTop: 0 }}>System Notices</h3>
              <p className="section-subtitle">Important institutional broadcasts.</p>
              {data.notices.map((notice) => (
                <NoticeCard key={notice.title} level={notice.level} title={notice.title} />
              ))}
              <button className="btn" style={{ width: "100%" }} type="button">
                Manage All Announcements
              </button>
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
