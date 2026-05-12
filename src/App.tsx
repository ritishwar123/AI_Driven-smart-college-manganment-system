import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { RoleProvider } from "@/contexts/RoleContext";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";
import { ProtectedRoute } from "@/components/ProtectedRoute";

// Auth pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";

// HOD pages
import Index from "./pages/Index";
import Timetable from "./pages/Timetable";
import LeaveManagement from "./pages/LeaveManagement";
import Reschedule from "./pages/Reschedule";
import Workload from "./pages/Workload";
import Feedback from "./pages/Feedback";
import Performance from "./pages/Performance";
import ActivityMonitor from "./pages/ActivityMonitor";

// Faculty pages
import FacultyDashboard from "./pages/faculty/FacultyDashboard";
import FacultyTimetable from "./pages/faculty/FacultyTimetable";
import FacultySubjects from "./pages/faculty/FacultySubjects";
import FacultyLeave from "./pages/faculty/FacultyLeave";
import FacultyAttendance from "./pages/faculty/FacultyAttendance";
import FacultyPerformance from "./pages/faculty/FacultyPerformance";
import FacultyEvents from "./pages/faculty/FacultyEvents";
import FacultyProfile from "./pages/faculty/FacultyProfile";

// Student pages
import StudentDashboard from "./pages/student/StudentDashboard";
import StudentTimetable from "./pages/student/StudentTimetable";
import StudentSubjects from "./pages/student/StudentSubjects";
import StudentAttendance from "./pages/student/StudentAttendance";
import StudentCalendar from "./pages/student/StudentCalendar";
import StudentEvents from "./pages/student/StudentEvents";
import StudentFeedback from "./pages/student/StudentFeedback";
import StudentDownloads from "./pages/student/StudentDownloads";
import StudentResults from "./pages/student/StudentResults";
import StudentProfile from "./pages/student/StudentProfile";

// Admin pages
import AdminDashboard from "./pages/admin/AdminDashboard";
import AdminUsers from "./pages/admin/AdminUsers";
import AdminDepartments from "./pages/admin/AdminDepartments";
import AdminTimetable from "./pages/admin/AdminTimetable";
import AdminLeave from "./pages/admin/AdminLeave";
import AdminEvents from "./pages/admin/AdminEvents";
import AdminFeedback from "./pages/admin/AdminFeedback";
import AdminChatbot from "./pages/admin/AdminChatbot";
import AdminReports from "./pages/admin/AdminReports";
import AdminRBAC from "./pages/admin/AdminRBAC";
import AdminLogs from "./pages/admin/AdminLogs";
import AdminNotifications from "./pages/admin/AdminNotifications";
import AdminContent from "./pages/admin/AdminContent";
import AdminBackup from "./pages/admin/AdminBackup";
import AdminSettings from "./pages/admin/AdminSettings";

import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

function RootRedirect() {
  const { isAuthenticated, user } = useAuth();
  if (!isAuthenticated) return <Navigate to="/login" replace />;
  const roleHome: Record<string, string> = { student: "/student", faculty: "/faculty", hod: "/dashboard", admin: "/admin" };
  return <Navigate to={roleHome[user!.role] || "/dashboard"} replace />;
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <AuthProvider>
        <RoleProvider>
          <BrowserRouter>
            <Routes>
              {/* Public */}
              <Route path="/login" element={<Login />} />
              <Route path="/signup" element={<Signup />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/" element={<RootRedirect />} />

              {/* HOD */}
              <Route path="/dashboard" element={<ProtectedRoute allowedRoles={["hod"]}><Index /></ProtectedRoute>} />
              <Route path="/timetable" element={<ProtectedRoute allowedRoles={["hod"]}><Timetable /></ProtectedRoute>} />
              <Route path="/leave" element={<ProtectedRoute allowedRoles={["hod"]}><LeaveManagement /></ProtectedRoute>} />
              <Route path="/reschedule" element={<ProtectedRoute allowedRoles={["hod"]}><Reschedule /></ProtectedRoute>} />
              <Route path="/workload" element={<ProtectedRoute allowedRoles={["hod"]}><Workload /></ProtectedRoute>} />
              <Route path="/feedback" element={<ProtectedRoute allowedRoles={["hod"]}><Feedback /></ProtectedRoute>} />
              <Route path="/performance" element={<ProtectedRoute allowedRoles={["hod"]}><Performance /></ProtectedRoute>} />
              <Route path="/activity" element={<ProtectedRoute allowedRoles={["hod"]}><ActivityMonitor /></ProtectedRoute>} />

              {/* Faculty */}
              <Route path="/faculty" element={<ProtectedRoute allowedRoles={["faculty"]}><FacultyDashboard /></ProtectedRoute>} />
              <Route path="/faculty/timetable" element={<ProtectedRoute allowedRoles={["faculty"]}><FacultyTimetable /></ProtectedRoute>} />
              <Route path="/faculty/subjects" element={<ProtectedRoute allowedRoles={["faculty"]}><FacultySubjects /></ProtectedRoute>} />
              <Route path="/faculty/leave" element={<ProtectedRoute allowedRoles={["faculty"]}><FacultyLeave /></ProtectedRoute>} />
              <Route path="/faculty/attendance" element={<ProtectedRoute allowedRoles={["faculty"]}><FacultyAttendance /></ProtectedRoute>} />
              <Route path="/faculty/performance" element={<ProtectedRoute allowedRoles={["faculty"]}><FacultyPerformance /></ProtectedRoute>} />
              <Route path="/faculty/events" element={<ProtectedRoute allowedRoles={["faculty"]}><FacultyEvents /></ProtectedRoute>} />
              <Route path="/faculty/profile" element={<ProtectedRoute allowedRoles={["faculty"]}><FacultyProfile /></ProtectedRoute>} />

              {/* Student */}
              <Route path="/student" element={<ProtectedRoute allowedRoles={["student"]}><StudentDashboard /></ProtectedRoute>} />
              <Route path="/student/timetable" element={<ProtectedRoute allowedRoles={["student"]}><StudentTimetable /></ProtectedRoute>} />
              <Route path="/student/subjects" element={<ProtectedRoute allowedRoles={["student"]}><StudentSubjects /></ProtectedRoute>} />
              <Route path="/student/attendance" element={<ProtectedRoute allowedRoles={["student"]}><StudentAttendance /></ProtectedRoute>} />
              <Route path="/student/calendar" element={<ProtectedRoute allowedRoles={["student"]}><StudentCalendar /></ProtectedRoute>} />
              <Route path="/student/events" element={<ProtectedRoute allowedRoles={["student"]}><StudentEvents /></ProtectedRoute>} />
              <Route path="/student/feedback" element={<ProtectedRoute allowedRoles={["student"]}><StudentFeedback /></ProtectedRoute>} />
              <Route path="/student/downloads" element={<ProtectedRoute allowedRoles={["student"]}><StudentDownloads /></ProtectedRoute>} />
              <Route path="/student/results" element={<ProtectedRoute allowedRoles={["student"]}><StudentResults /></ProtectedRoute>} />
              <Route path="/student/profile" element={<ProtectedRoute allowedRoles={["student"]}><StudentProfile /></ProtectedRoute>} />

              {/* Admin */}
              <Route path="/admin" element={<ProtectedRoute allowedRoles={["admin"]}><AdminDashboard /></ProtectedRoute>} />
              <Route path="/admin/users" element={<ProtectedRoute allowedRoles={["admin"]}><AdminUsers /></ProtectedRoute>} />
              <Route path="/admin/departments" element={<ProtectedRoute allowedRoles={["admin"]}><AdminDepartments /></ProtectedRoute>} />
              <Route path="/admin/timetable" element={<ProtectedRoute allowedRoles={["admin"]}><AdminTimetable /></ProtectedRoute>} />
              <Route path="/admin/leave" element={<ProtectedRoute allowedRoles={["admin"]}><AdminLeave /></ProtectedRoute>} />
              <Route path="/admin/events" element={<ProtectedRoute allowedRoles={["admin"]}><AdminEvents /></ProtectedRoute>} />
              <Route path="/admin/feedback" element={<ProtectedRoute allowedRoles={["admin"]}><AdminFeedback /></ProtectedRoute>} />
              <Route path="/admin/chatbot" element={<ProtectedRoute allowedRoles={["admin"]}><AdminChatbot /></ProtectedRoute>} />
              <Route path="/admin/reports" element={<ProtectedRoute allowedRoles={["admin"]}><AdminReports /></ProtectedRoute>} />
              <Route path="/admin/rbac" element={<ProtectedRoute allowedRoles={["admin"]}><AdminRBAC /></ProtectedRoute>} />
              <Route path="/admin/logs" element={<ProtectedRoute allowedRoles={["admin"]}><AdminLogs /></ProtectedRoute>} />
              <Route path="/admin/notifications" element={<ProtectedRoute allowedRoles={["admin"]}><AdminNotifications /></ProtectedRoute>} />
              <Route path="/admin/content" element={<ProtectedRoute allowedRoles={["admin"]}><AdminContent /></ProtectedRoute>} />
              <Route path="/admin/backup" element={<ProtectedRoute allowedRoles={["admin"]}><AdminBackup /></ProtectedRoute>} />
              <Route path="/admin/settings" element={<ProtectedRoute allowedRoles={["admin"]}><AdminSettings /></ProtectedRoute>} />

              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </RoleProvider>
      </AuthProvider>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
