export const mockFaculty = [
  { id: "1", name: "Dr. Priya Sharma", subject: "Data Structures", hours: 18, maxHours: 20, status: "active", rating: 4.5, email: "priya.sharma@mlrit.ac.in" },
  { id: "2", name: "Prof. Rajesh Kumar", subject: "Operating Systems", hours: 22, maxHours: 20, status: "overloaded", rating: 4.2, email: "rajesh.kumar@mlrit.ac.in" },
  { id: "3", name: "Dr. Anita Desai", subject: "Database Systems", hours: 14, maxHours: 20, status: "active", rating: 4.8, email: "anita.desai@mlrit.ac.in" },
  { id: "4", name: "Prof. Vikram Patel", subject: "Computer Networks", hours: 10, maxHours: 20, status: "underloaded", rating: 3.9, email: "vikram.patel@mlrit.ac.in" },
  { id: "5", name: "Dr. Meera Nair", subject: "Software Engineering", hours: 16, maxHours: 20, status: "active", rating: 4.6, email: "meera.nair@mlrit.ac.in" },
  { id: "6", name: "Prof. Suresh Reddy", subject: "Machine Learning", hours: 20, maxHours: 20, status: "active", rating: 4.3, email: "suresh.reddy@mlrit.ac.in" },
];

export const mockLeaveRequests = [
  { id: "1", faculty: "Dr. Priya Sharma", type: "Casual Leave", from: "2026-03-25", to: "2026-03-26", days: 2, reason: "Family function", status: "pending" as const, appliedOn: "2026-03-20" },
  { id: "2", faculty: "Prof. Rajesh Kumar", type: "Medical Leave", from: "2026-03-24", to: "2026-03-28", days: 5, reason: "Medical procedure", status: "pending" as const, appliedOn: "2026-03-19" },
  { id: "3", faculty: "Dr. Anita Desai", type: "Academic Leave", from: "2026-04-01", to: "2026-04-03", days: 3, reason: "Conference attendance", status: "approved" as const, appliedOn: "2026-03-15" },
  { id: "4", faculty: "Prof. Vikram Patel", type: "Casual Leave", from: "2026-03-22", to: "2026-03-22", days: 1, reason: "Personal work", status: "rejected" as const, appliedOn: "2026-03-18" },
  { id: "5", faculty: "Dr. Meera Nair", type: "Medical Leave", from: "2026-03-27", to: "2026-03-29", days: 3, reason: "Health checkup", status: "pending" as const, appliedOn: "2026-03-21" },
];

export const mockTimetable = [
  { id: "1", day: "Monday", time: "9:00 AM", subject: "Data Structures", faculty: "Dr. Priya Sharma", room: "CS-101", section: "A" },
  { id: "2", day: "Monday", time: "10:00 AM", subject: "Operating Systems", faculty: "Prof. Rajesh Kumar", room: "CS-102", section: "B" },
  { id: "3", day: "Monday", time: "11:00 AM", subject: "Database Systems", faculty: "Dr. Anita Desai", room: "CS-103", section: "A" },
  { id: "4", day: "Monday", time: "2:00 PM", subject: "Computer Networks", faculty: "Prof. Vikram Patel", room: "CS-104", section: "C" },
  { id: "5", day: "Tuesday", time: "9:00 AM", subject: "Software Engineering", faculty: "Dr. Meera Nair", room: "CS-101", section: "B" },
  { id: "6", day: "Tuesday", time: "10:00 AM", subject: "Machine Learning", faculty: "Prof. Suresh Reddy", room: "CS-105", section: "A" },
  { id: "7", day: "Tuesday", time: "11:00 AM", subject: "Data Structures", faculty: "Dr. Priya Sharma", room: "CS-102", section: "C" },
  { id: "8", day: "Wednesday", time: "9:00 AM", subject: "Operating Systems", faculty: "Prof. Rajesh Kumar", room: "CS-101", section: "A" },
  { id: "9", day: "Wednesday", time: "10:00 AM", subject: "Database Systems", faculty: "Dr. Anita Desai", room: "CS-103", section: "B" },
  { id: "10", day: "Wednesday", time: "2:00 PM", subject: "Software Engineering", faculty: "Dr. Meera Nair", room: "CS-104", section: "A" },
  { id: "11", day: "Thursday", time: "9:00 AM", subject: "Computer Networks", faculty: "Prof. Vikram Patel", room: "CS-102", section: "C" },
  { id: "12", day: "Thursday", time: "10:00 AM", subject: "Machine Learning", faculty: "Prof. Suresh Reddy", room: "CS-105", section: "B" },
  { id: "13", day: "Thursday", time: "11:00 AM", subject: "Data Structures", faculty: "Dr. Priya Sharma", room: "CS-101", section: "A" },
  { id: "14", day: "Friday", time: "9:00 AM", subject: "Operating Systems", faculty: "Prof. Rajesh Kumar", room: "CS-103", section: "C" },
  { id: "15", day: "Friday", time: "10:00 AM", subject: "Software Engineering", faculty: "Dr. Meera Nair", room: "CS-102", section: "B" },
  { id: "16", day: "Friday", time: "2:00 PM", subject: "Database Systems", faculty: "Dr. Anita Desai", room: "CS-104", section: "A" },
];

export const mockFeedback = [
  { id: "1", faculty: "Dr. Priya Sharma", subject: "Data Structures", rating: 4.5, semester: "Fall 2025", comments: 42, topComment: "Excellent teaching methodology" },
  { id: "2", faculty: "Prof. Rajesh Kumar", subject: "Operating Systems", rating: 4.2, semester: "Fall 2025", comments: 38, topComment: "Very knowledgeable but fast-paced" },
  { id: "3", faculty: "Dr. Anita Desai", subject: "Database Systems", rating: 4.8, semester: "Fall 2025", comments: 45, topComment: "Best professor in the department" },
  { id: "4", faculty: "Prof. Vikram Patel", subject: "Computer Networks", rating: 3.9, semester: "Fall 2025", comments: 30, topComment: "Good content, needs better examples" },
  { id: "5", faculty: "Dr. Meera Nair", subject: "Software Engineering", rating: 4.6, semester: "Fall 2025", comments: 40, topComment: "Practical approach to teaching" },
  { id: "6", faculty: "Prof. Suresh Reddy", subject: "Machine Learning", rating: 4.3, semester: "Fall 2025", comments: 35, topComment: "Inspiring and engaging lectures" },
];

export const mockWorkloadData = [
  { name: "Dr. Priya", current: 18, max: 20 },
  { name: "Prof. Rajesh", current: 22, max: 20 },
  { name: "Dr. Anita", current: 14, max: 20 },
  { name: "Prof. Vikram", current: 10, max: 20 },
  { name: "Dr. Meera", current: 16, max: 20 },
  { name: "Prof. Suresh", current: 20, max: 20 },
];

export const mockPerformanceData = [
  { month: "Sep", avgRating: 4.1, attendance: 92 },
  { month: "Oct", avgRating: 4.3, attendance: 88 },
  { month: "Nov", avgRating: 4.2, attendance: 90 },
  { month: "Dec", avgRating: 4.5, attendance: 85 },
  { month: "Jan", avgRating: 4.4, attendance: 91 },
  { month: "Feb", avgRating: 4.6, attendance: 93 },
  { month: "Mar", avgRating: 4.5, attendance: 89 },
];

export const mockRecentActivity = [
  { id: "1", action: "Leave approved", detail: "Dr. Anita Desai - Conference attendance", time: "2 hours ago", type: "success" as const },
  { id: "2", action: "Schedule conflict", detail: "CS-101 double-booked on Thursday 11 AM", time: "3 hours ago", type: "warning" as const },
  { id: "3", action: "New leave request", detail: "Dr. Meera Nair - Medical Leave (3 days)", time: "5 hours ago", type: "info" as const },
  { id: "4", action: "Feedback received", detail: "42 new student responses for Data Structures", time: "1 day ago", type: "info" as const },
  { id: "5", action: "Faculty overloaded", detail: "Prof. Rajesh Kumar exceeding 20hr limit", time: "1 day ago", type: "warning" as const },
];
