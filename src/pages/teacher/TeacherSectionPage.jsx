import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import DataTable from "../../components/DataTable";
import NoticeCard from "../../components/NoticeCard";
import PortalPageState from "../../components/PortalPageState";
import { TEACHER_SIDEBAR_ITEMS } from "../../constants/sidebarItems";
import usePortalContent from "../../hooks/usePortalContent";

export default function TeacherSectionPage({ title, slug }) {
  const { session, data, loading, error } = usePortalContent("teacher", "section", slug);

  return (
    <DashboardLayout
      brand={data?.brand ?? "EduConnect ERP"}
      portalTitle={data?.portalTitle ?? "Faculty Dashboard"}
      sidebarItems={TEACHER_SIDEBAR_ITEMS}
      userName={data?.userName ?? session?.userName ?? "Teacher"}
      userMeta={data?.userMeta ?? session?.userMeta ?? ""}
    >
      {loading ? (
        <PortalPageState title={`Loading ${title}`} message="Fetching section data from the backend." />
      ) : error ? (
        <PortalPageState title={`Unable to load ${title}`} message={error} />
      ) : (
        <>
          <h2 className="section-title" style={{ marginTop: 0 }}>
            {data.title}
          </h2>
          <p className="section-subtitle">{data.subtitle}</p>

          <div className="stat-grid" style={{ gridTemplateColumns: "repeat(3, minmax(180px, 1fr))" }}>
            {data.stats.map((item) => (
              <StatCard key={item.title} title={item.title} value={item.value} sub={item.sub} />
            ))}
          </div>

          <div className="split">
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>{data.table.title}</h3>
              <DataTable columns={data.table.columns} rows={data.table.rows} />
            </div>

            <div className="panel">
              <h3 style={{ marginTop: 0 }}>{data.noticesTitle}</h3>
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
