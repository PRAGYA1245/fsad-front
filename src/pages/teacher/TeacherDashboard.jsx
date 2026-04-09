import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import StatCard from "../../components/StatCard";
import InfoListPanel from "../../components/InfoListPanel";
import PortalPageState from "../../components/PortalPageState";
import { TEACHER_SIDEBAR_ITEMS } from "../../constants/sidebarItems";
import usePortalContent from "../../hooks/usePortalContent";

export default function TeacherDashboard() {
  const navigate = useNavigate();
  const { session, data, loading, error } = usePortalContent("teacher", "dashboard");

  return (
    <DashboardLayout
      brand={data?.brand ?? "EduConnect ERP"}
      portalTitle={data?.portalTitle ?? "Faculty Dashboard"}
      sidebarItems={TEACHER_SIDEBAR_ITEMS}
      activeItem="Home"
      userName={data?.userName ?? session?.userName ?? "Teacher"}
      userMeta={data?.userMeta ?? session?.userMeta ?? ""}
    >
      {loading ? (
        <PortalPageState
          title="Loading faculty dashboard"
          message="Fetching teacher activity, schedules, and class summaries."
        />
      ) : error ? (
        <PortalPageState title="Unable to load faculty dashboard" message={error} />
      ) : (
        <>
          <div className="row" style={{ marginBottom: 8 }}>
            <div>
              <h2 className="section-title" style={{ margin: 0, fontSize: 36 }}>
                {data.title}
              </h2>
              <p className="section-subtitle">{data.subtitle}</p>
            </div>
            <div className="row">
              {data.actions.map((action) => (
                <button
                  key={action.label}
                  className={action.variant === "primary" ? "btn primary" : "btn"}
                  type="button"
                  onClick={() => action.path && navigate(action.path)}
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
            <div>
              <h3 style={{ marginTop: 4 }}>My Assigned Classes</h3>
              <div className="class-grid">
                {data.classes.map((classItem) => (
                  <div key={classItem.title} className="card class-card">
                    <div className="row">
                      <strong>{classItem.title}</strong>
                      <span
                        className={classItem.status === "In Session" ? "badge-blue" : "pill"}
                      >
                        {classItem.status}
                      </span>
                    </div>
                    <p className="section-subtitle">{classItem.subtitle}</p>
                    <div className="row">
                      {classItem.actions.map((action) => (
                        <button
                          key={`${classItem.title}-${action.label}`}
                          className="btn"
                          type="button"
                          onClick={() => action.path && navigate(action.path)}
                        >
                          {action.label}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <InfoListPanel
                title={data.attendanceTracker.title}
                subtitle={data.attendanceTracker.subtitle}
                items={data.attendanceTracker.items}
              />
              <InfoListPanel
                title={data.dailyTimetable.title}
                subtitle={data.dailyTimetable.subtitle}
                items={data.dailyTimetable.items}
              />
            </div>
          </div>
        </>
      )}
    </DashboardLayout>
  );
}
