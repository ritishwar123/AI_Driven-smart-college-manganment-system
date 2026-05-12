// Mock data for the Faculty Module — focused on Dr. Priya Sharma's view

export const currentFaculty = {
  id: "1",
  name: "Dr. Priya Sharma",
  initials: "PS",
  email: "priya.sharma@mlrit.ac.in",
  phone: "+91 98765 43210",
  department: "Computer Science",
  designation: "Associate Professor",
  subjects: ["Data Structures", "Algorithms"],
  joinDate: "2018-07-15",
  avatar: null,
};

export const facultySubjects = [
  { id: "1", name: "Data Structures", code: "CS301", section: "A", students: 60, schedule: "Mon 9 AM, Thu 11 AM", room: "CS-101", semester: "Spring 2026" },
  { id: "2", name: "Data Structures", code: "CS301", section: "C", students: 55, schedule: "Tue 11 AM", room: "CS-102", semester: "Spring 2026" },
  { id: "3", name: "Algorithms", code: "CS401", section: "B", students: 48, schedule: "Wed 10 AM, Fri 2 PM", room: "CS-103", semester: "Spring 2026" },
];

export const facultyTimetable = [
  { id: "1", day: "Monday", time: "9:00 AM", subject: "Data Structures", section: "A", room: "CS-101", type: "Lecture" },
  { id: "2", day: "Tuesday", time: "11:00 AM", subject: "Data Structures", section: "C", room: "CS-102", type: "Lecture" },
  { id: "3", day: "Wednesday", time: "10:00 AM", subject: "Algorithms", section: "B", room: "CS-103", type: "Lecture" },
  { id: "4", day: "Thursday", time: "9:00 AM", subject: "Data Structures Lab", section: "A", room: "Lab-1", type: "Lab" },
  { id: "5", day: "Thursday", time: "11:00 AM", subject: "Data Structures", section: "A", room: "CS-101", type: "Lecture" },
  { id: "6", day: "Friday", time: "10:00 AM", subject: "Algorithms", section: "B", room: "CS-103", type: "Lecture" },
  { id: "7", day: "Friday", time: "2:00 PM", subject: "Algorithms Lab", section: "B", room: "Lab-2", type: "Lab" },
];

export const facultyLeaves = [
  { id: "1", type: "Casual Leave", from: "2026-02-10", to: "2026-02-11", days: 2, reason: "Personal work", status: "approved" as const, appliedOn: "2026-02-05", substitute: "Dr. Anita Desai" },
  { id: "2", type: "Medical Leave", from: "2026-01-20", to: "2026-01-22", days: 3, reason: "Fever", status: "approved" as const, appliedOn: "2026-01-18", substitute: "Prof. Suresh Reddy" },
  { id: "3", type: "Academic Leave", from: "2026-04-05", to: "2026-04-07", days: 3, reason: "Research conference", status: "pending" as const, appliedOn: "2026-03-20", substitute: null },
];

export const facultyEvents = [
  { id: "1", title: "Department Faculty Meeting", date: "2026-03-25", time: "3:00 PM", location: "Conference Room A", type: "meeting" as const },
  { id: "2", title: "Mid-Semester Exam — Data Structures", date: "2026-03-28", time: "10:00 AM", location: "Exam Hall 1", type: "exam" as const },
  { id: "3", title: "Workshop: AI in Education", date: "2026-04-02", time: "2:00 PM", location: "MLRIT Auditorium", type: "event" as const },
  { id: "4", title: "Assignment Submission Deadline — CS301", date: "2026-03-30", time: "11:59 PM", location: "MLRIT Online Portal", type: "deadline" as const },
  { id: "5", title: "MLRIT Annual Day Celebration", date: "2026-04-15", time: "10:00 AM", location: "MLRIT Main Ground", type: "event" as const },
];

export const facultyNotifications = [
  { id: "1", message: "Your leave request for April 5-7 is pending approval.", time: "1 hour ago", read: false },
  { id: "2", message: "New student feedback received for Data Structures (Section A).", time: "3 hours ago", read: false },
  { id: "3", message: "Faculty meeting scheduled for March 25 at 3 PM.", time: "1 day ago", read: true },
  { id: "4", message: "Mid-semester exam schedule published.", time: "2 days ago", read: true },
];

export const facultyAttendance = [
  { id: "1", subject: "Data Structures", section: "A", date: "2026-03-24", present: 52, absent: 8, total: 60 },
  { id: "2", subject: "Data Structures", section: "C", date: "2026-03-24", present: 48, absent: 7, total: 55 },
  { id: "3", subject: "Algorithms", section: "B", date: "2026-03-24", present: 44, absent: 4, total: 48 },
];

export const facultyPerformanceData = [
  { month: "Sep", rating: 4.3, attendance: 95 },
  { month: "Oct", rating: 4.5, attendance: 92 },
  { month: "Nov", rating: 4.4, attendance: 97 },
  { month: "Dec", rating: 4.6, attendance: 88 },
  { month: "Jan", rating: 4.5, attendance: 94 },
  { month: "Feb", rating: 4.7, attendance: 96 },
  { month: "Mar", rating: 4.5, attendance: 93 },
];

export const studentPerformance = [
  { subject: "Data Structures (A)", avgScore: 72, passRate: 88, topScore: 98 },
  { subject: "Data Structures (C)", avgScore: 68, passRate: 82, topScore: 95 },
  { subject: "Algorithms (B)", avgScore: 75, passRate: 90, topScore: 99 },
];
