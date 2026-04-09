import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import NoticeCard from "../../components/NoticeCard";
import DataTable from "../../components/DataTable";
import PortalPageState from "../../components/PortalPageState";
import { STUDENT_SIDEBAR_ITEMS } from "../../constants/sidebarItems";
import usePortalContent from "../../hooks/usePortalContent";

export default function StudentDashboard() {
  const { session, data, loading, error } = usePortalContent("student", "dashboard");

  return (
    <DashboardLayout
      brand={data?.brand ?? "EduConnect ERP"}
      portalTitle={data?.portalTitle ?? "Student Portal"}
      sidebarItems={STUDENT_SIDEBAR_ITEMS}
      activeItem="Home"
      userName={data?.userName ?? session?.userName ?? "Student"}
      userMeta={data?.userMeta ?? session?.userMeta ?? ""}
    >
      {loading ? (
        <PortalPageState
          title="Loading student dashboard"
          message="Fetching profile summary, courses, and notices from the backend."
        />
      ) : error ? (
        <PortalPageState title="Unable to load student dashboard" message={error} />
      ) : (
        <>
          <section className="hero">
            <p>{data.hero.intro}</p>
            <h2>{data.hero.title}</h2>
            <div className="hero-meta">
              {data.hero.meta.map((item) => (
                <span key={item}>{item}</span>
              ))}
            </div>
          </section>

          <div className="stat-grid" style={{ gridTemplateColumns: "repeat(3, minmax(170px, 1fr))" }}>
            {data.stats.map((item) => (
              <StatCard key={item.title} title={item.title} value={item.value} sub={item.sub} />
            ))}
          </div>

          <h3>Academic Portfolio</h3>
          <div className="portfolio-grid" style={{ marginBottom: 16 }}>
            {data.portfolioStats.map((item) => (
              <StatCard key={item.title} title={item.title} value={item.value} />
            ))}
          </div>

          <div className="split">
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>{data.courseRegistration.title}</h3>
              <p className="section-subtitle">Live registration snapshot from the backend.</p>
              <DataTable
                columns={data.courseRegistration.columns}
                rows={data.courseRegistration.rows}
              />
            </div>

            <div className="panel">
              <h3 style={{ marginTop: 0 }}>Important Notices</h3>
              <p className="section-subtitle">Important updates for your current semester.</p>
              {data.notices.map((notice) => (
                <NoticeCard key={notice.title} level={notice.level} title={notice.title} />
              ))}
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
