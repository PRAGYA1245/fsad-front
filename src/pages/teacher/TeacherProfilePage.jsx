import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import DataTable from "../../components/DataTable";
import InfoListPanel from "../../components/InfoListPanel";
import PortalPageState from "../../components/PortalPageState";
import { TEACHER_SIDEBAR_ITEMS } from "../../constants/sidebarItems";
import usePortalContent from "../../hooks/usePortalContent";

export default function TeacherProfilePage() {
  const { session, data, loading, error } = usePortalContent("teacher", "profile");

  return (
    <DashboardLayout
      brand={data?.brand ?? "EduConnect ERP"}
      portalTitle={data?.portalTitle ?? "Faculty Dashboard"}
      sidebarItems={TEACHER_SIDEBAR_ITEMS}
      userName={data?.userName ?? session?.userName ?? "Teacher"}
      userMeta={data?.userMeta ?? session?.userMeta ?? ""}
    >
      {loading ? (
        <PortalPageState title="Loading profile" message="Fetching faculty profile details." />
      ) : error ? (
        <PortalPageState title="Unable to load profile" message={error} />
      ) : (
        <>
          <h2 className="section-title" style={{ marginTop: 0 }}>
            {data.title}
          </h2>
          <p className="section-subtitle">{data.subtitle}</p>

          <div className="stat-grid" style={{ gridTemplateColumns: "repeat(3, minmax(170px, 1fr))" }}>
            {data.stats.map((item) => (
              <StatCard key={item.title} title={item.title} value={item.value} sub={item.sub} />
            ))}
          </div>

          <div className="split">
            <div className="panel">
              <h3 style={{ marginTop: 0 }}>{data.primaryTable.title}</h3>
              <DataTable columns={data.primaryTable.columns} rows={data.primaryTable.rows} />
            </div>
            <InfoListPanel
              title={data.secondaryPanel.title}
              subtitle={data.secondaryPanel.subtitle}
              items={data.secondaryPanel.items}
            />
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
