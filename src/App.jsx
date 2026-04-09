import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/auth/Login";
import ForgotPassword from "./pages/auth/ForgotPassword";
import NeedHelp from "./pages/auth/NeedHelp";
import AdminDashboard from "./pages/admin/AdminDashboard";
import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentSectionPage from "./pages/student/StudentSectionPage";
import TeacherSectionPage from "./pages/teacher/TeacherSectionPage";
import AdminSectionPage from "./pages/admin/AdminSectionPage";
import StudentProfilePage from "./pages/student/StudentProfilePage";
import TeacherProfilePage from "./pages/teacher/TeacherProfilePage";
import AdminProfilePage from "./pages/admin/AdminProfilePage";
import {
  STUDENT_SIDEBAR_ITEMS,
  TEACHER_SIDEBAR_ITEMS,
  ADMIN_SIDEBAR_ITEMS,
} from "./constants/sidebarItems";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/need-help" element={<NeedHelp />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/teacher" element={<TeacherDashboard />} />
        <Route path="/student" element={<StudentDashboard />} />
        <Route path="/student/profile" element={<StudentProfilePage />} />
        <Route path="/teacher/profile" element={<TeacherProfilePage />} />
        <Route path="/admin/profile" element={<AdminProfilePage />} />

        {STUDENT_SIDEBAR_ITEMS.filter((item) => item.path !== "/student").map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={<StudentSectionPage title={item.label} slug={item.path.split("/").pop()} />}
          />
        ))}

        {TEACHER_SIDEBAR_ITEMS.filter((item) => item.path !== "/teacher").map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={<TeacherSectionPage title={item.label} slug={item.path.split("/").pop()} />}
          />
        ))}

        {ADMIN_SIDEBAR_ITEMS.filter((item) => item.path !== "/admin").map((item) => (
          <Route
            key={item.path}
            path={item.path}
            element={<AdminSectionPage title={item.label} slug={item.path.split("/").pop()} />}
          />
        ))}
      </Routes>
    </BrowserRouter>
  );
}
