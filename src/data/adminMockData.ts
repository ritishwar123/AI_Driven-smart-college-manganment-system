export const adminStats = {
  totalStudents: 3240,
  totalFaculty: 186,
  departments: 8,
  activeClasses: 124,
};

export const adminDepartments = [
  { id: "1", name: "Computer Science & Engineering", code: "CSE", hod: "Dr. Harish Kumar", faculty: 32, students: 640, status: "active" },
  { id: "2", name: "Electronics & Communication", code: "ECE", hod: "Dr. Sunita Rao", faculty: 28, students: 520, status: "active" },
  { id: "3", name: "Electrical Engineering", code: "EEE", hod: "Dr. Ramesh Babu", faculty: 22, students: 380, status: "active" },
  { id: "4", name: "Mechanical Engineering", code: "MECH", hod: "Dr. Vinay Reddy", faculty: 26, students: 440, status: "active" },
  { id: "5", name: "Civil Engineering", code: "CIVIL", hod: "Dr. Lakshmi Devi", faculty: 20, students: 320, status: "active" },
  { id: "6", name: "Information Technology", code: "IT", hod: "Dr. Kiran Prakash", faculty: 24, students: 480, status: "active" },
  { id: "7", name: "Artificial Intelligence & ML", code: "AIML", hod: "Dr. Neha Gupta", faculty: 18, students: 280, status: "active" },
  { id: "8", name: "Data Science", code: "DS", hod: "Dr. Arun Shetty", faculty: 16, students: 180, status: "active" },
];

export const adminUsers = [
  { id: "u1", name: "Rahul Mehta", email: "rahul.mehta@mlrit.ac.in", role: "student", department: "CSE", status: "active", joinedOn: "2024-07-15" },
  { id: "u2", name: "Sneha Reddy", email: "sneha.reddy@mlrit.ac.in", role: "student", department: "ECE", status: "active", joinedOn: "2024-07-15" },
  { id: "u3", name: "Dr. Priya Sharma", email: "priya.sharma@mlrit.ac.in", role: "faculty", department: "CSE", status: "active", joinedOn: "2020-06-01" },
  { id: "u4", name: "Prof. Rajesh Kumar", email: "rajesh.kumar@mlrit.ac.in", role: "faculty", department: "CSE", status: "active", joinedOn: "2019-08-01" },
  { id: "u5", name: "Dr. Harish Kumar", email: "harish.kumar@mlrit.ac.in", role: "hod", department: "CSE", status: "active", joinedOn: "2018-01-15" },
  { id: "u6", name: "Amit Joshi", email: "amit.joshi@mlrit.ac.in", role: "student", department: "MECH", status: "inactive", joinedOn: "2023-07-15" },
  { id: "u7", name: "Dr. Sunita Rao", email: "sunita.rao@mlrit.ac.in", role: "hod", department: "ECE", status: "active", joinedOn: "2017-06-01" },
  { id: "u8", name: "Kavya Nair", email: "kavya.nair@mlrit.ac.in", role: "student", department: "IT", status: "active", joinedOn: "2024-07-15" },
];

export const adminRecentActivity = [
  { id: "1", action: "New user registered", detail: "Kavya Nair (Student, IT)", time: "10 minutes ago", type: "info" as const },
  { id: "2", action: "Leave approved", detail: "Dr. Anita Desai – Conference attendance", time: "1 hour ago", type: "success" as const },
  { id: "3", action: "Department updated", detail: "AIML department – New HOD assigned", time: "2 hours ago", type: "info" as const },
  { id: "4", action: "Schedule conflict", detail: "CS-101 double-booked on Thursday 11 AM", time: "3 hours ago", type: "warning" as const },
  { id: "5", action: "System backup", detail: "Automated backup completed successfully", time: "6 hours ago", type: "success" as const },
  { id: "6", action: "Bulk upload", detail: "142 student records uploaded for CSE", time: "1 day ago", type: "info" as const },
];

export const adminAlerts = [
  { id: "1", title: "Server maintenance scheduled", description: "Maintenance window: April 12, 2:00 AM – 5:00 AM", severity: "warning" as const },
  { id: "2", title: "3 pending leave requests", description: "Faculty leave requests awaiting approval", severity: "info" as const },
  { id: "3", title: "Low storage warning", description: "Document storage at 85% capacity", severity: "warning" as const },
  { id: "4", title: "New feedback submissions", description: "42 new student feedback responses received", severity: "info" as const },
];

export const adminEvents = [
  { id: "1", title: "Annual Tech Fest – Yukta 2026", date: "2026-04-20", target: "All", status: "published" as const },
  { id: "2", title: "Faculty Development Program", date: "2026-04-15", target: "Faculty", status: "published" as const },
  { id: "3", title: "Mid-Semester Examinations", date: "2026-04-25", target: "Students", status: "draft" as const },
  { id: "4", title: "Alumni Meet 2026", date: "2026-05-10", target: "All", status: "draft" as const },
  { id: "5", title: "Workshop on AI & ML", date: "2026-04-18", target: "CSE, AIML, DS", status: "published" as const },
];

export const adminFeedbackItems = [
  { id: "1", student: "Rahul M.", category: "Infrastructure", subject: "Lab equipment outdated", status: "open" as const, date: "2026-04-05" },
  { id: "2", student: "Sneha R.", category: "Academics", subject: "Need more practical sessions", status: "in-progress" as const, date: "2026-04-04" },
  { id: "3", student: "Amit J.", category: "Hostel", subject: "Water supply issue", status: "resolved" as const, date: "2026-04-02" },
  { id: "4", student: "Kavya N.", category: "Library", subject: "Extend library hours", status: "open" as const, date: "2026-04-06" },
  { id: "5", student: "Pradeep K.", category: "Transport", subject: "Bus route change request", status: "open" as const, date: "2026-04-07" },
];

export const adminSystemLogs = [
  { id: "1", user: "admin@mlrit.ac.in", action: "Login", details: "Admin panel accessed", timestamp: "2026-04-08 09:15:00", ip: "192.168.1.10" },
  { id: "2", user: "harish.kumar@mlrit.ac.in", action: "Leave Approval", details: "Approved leave for Dr. Anita Desai", timestamp: "2026-04-08 08:30:00", ip: "192.168.1.25" },
  { id: "3", user: "admin@mlrit.ac.in", action: "User Created", details: "New student: Kavya Nair added", timestamp: "2026-04-07 16:45:00", ip: "192.168.1.10" },
  { id: "4", user: "admin@mlrit.ac.in", action: "Backup", details: "System backup initiated", timestamp: "2026-04-07 02:00:00", ip: "System" },
  { id: "5", user: "priya.sharma@mlrit.ac.in", action: "Login", details: "Faculty portal accessed", timestamp: "2026-04-07 09:00:00", ip: "192.168.1.42" },
];

export const adminEnrollmentData = [
  { month: "Aug", students: 2800 },
  { month: "Sep", students: 3000 },
  { month: "Oct", students: 3100 },
  { month: "Nov", students: 3150 },
  { month: "Dec", students: 3180 },
  { month: "Jan", students: 3200 },
  { month: "Feb", students: 3220 },
  { month: "Mar", students: 3240 },
];

export const adminDeptDistribution = [
  { name: "CSE", value: 640, fill: "hsl(var(--chart-1))" },
  { name: "ECE", value: 520, fill: "hsl(var(--chart-2))" },
  { name: "EEE", value: 380, fill: "hsl(var(--chart-3))" },
  { name: "MECH", value: 440, fill: "hsl(var(--chart-4))" },
  { name: "CIVIL", value: 320, fill: "hsl(var(--chart-5))" },
  { name: "IT", value: 480, fill: "hsl(var(--primary))" },
  { name: "AIML", value: 280, fill: "hsl(var(--secondary))" },
  { name: "DS", value: 180, fill: "hsl(var(--accent))" },
];
