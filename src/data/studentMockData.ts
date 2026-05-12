export const currentStudent = {
  id: "s1",
  name: "Rahul Mehta",
  initials: "RM",
  email: "rahul.mehta@mlrit.ac.in",
  phone: "+91 98765 12345",
  department: "Computer Science",
  semester: "6th Semester",
  rollNo: "CS2023045",
  batch: "2023-2027",
  section: "A",
  avatar: null,
};

export const studentSubjects = [
  { id: "1", name: "Data Structures", code: "CS301", faculty: "Dr. Priya Sharma", credits: 4, schedule: "Mon 9 AM, Thu 11 AM", room: "CS-101" },
  { id: "2", name: "Algorithms", code: "CS401", faculty: "Dr. Priya Sharma", credits: 4, schedule: "Wed 10 AM, Fri 2 PM", room: "CS-103" },
  { id: "3", name: "Database Systems", code: "CS302", faculty: "Dr. Anita Desai", credits: 3, schedule: "Tue 9 AM, Thu 2 PM", room: "CS-104" },
  { id: "4", name: "Operating Systems", code: "CS303", faculty: "Prof. Suresh Reddy", credits: 3, schedule: "Mon 2 PM, Wed 11 AM", room: "CS-105" },
  { id: "5", name: "Computer Networks", code: "CS304", faculty: "Dr. Rajesh Gupta", credits: 3, schedule: "Tue 2 PM, Fri 9 AM", room: "CS-106" },
];

export const studentTimetable = [
  { id: "1", day: "Monday", time: "9:00 AM", subject: "Data Structures", faculty: "Dr. Priya Sharma", room: "CS-101", type: "Lecture" as const },
  { id: "2", day: "Monday", time: "2:00 PM", subject: "Operating Systems", faculty: "Prof. Suresh Reddy", room: "CS-105", type: "Lecture" as const },
  { id: "3", day: "Tuesday", time: "9:00 AM", subject: "Database Systems", faculty: "Dr. Anita Desai", room: "CS-104", type: "Lecture" as const },
  { id: "4", day: "Tuesday", time: "2:00 PM", subject: "Computer Networks", faculty: "Dr. Rajesh Gupta", room: "CS-106", type: "Lecture" as const },
  { id: "5", day: "Wednesday", time: "10:00 AM", subject: "Algorithms", faculty: "Dr. Priya Sharma", room: "CS-103", type: "Lecture" as const },
  { id: "6", day: "Wednesday", time: "11:00 AM", subject: "Operating Systems", faculty: "Prof. Suresh Reddy", room: "CS-105", type: "Lecture" as const },
  { id: "7", day: "Thursday", time: "9:00 AM", subject: "Data Structures Lab", faculty: "Dr. Priya Sharma", room: "Lab-1", type: "Lab" as const },
  { id: "8", day: "Thursday", time: "11:00 AM", subject: "Data Structures", faculty: "Dr. Priya Sharma", room: "CS-101", type: "Lecture" as const },
  { id: "9", day: "Thursday", time: "2:00 PM", subject: "Database Systems", faculty: "Dr. Anita Desai", room: "CS-104", type: "Lecture" as const },
  { id: "10", day: "Friday", time: "9:00 AM", subject: "Computer Networks", faculty: "Dr. Rajesh Gupta", room: "CS-106", type: "Lecture" as const },
  { id: "11", day: "Friday", time: "2:00 PM", subject: "Algorithms", faculty: "Dr. Priya Sharma", room: "CS-103", type: "Lecture" as const },
];

export const studentEvents = [
  { id: "1", title: "Mid-Semester Exam — Data Structures", date: "2026-03-28", time: "10:00 AM", location: "Exam Hall 1", type: "exam" as const, category: "Academic" },
  { id: "2", title: "Workshop: AI in Education", date: "2026-04-02", time: "2:00 PM", location: "MLRIT Auditorium", type: "event" as const, category: "Workshop" },
  { id: "3", title: "Assignment Deadline — CS301", date: "2026-03-30", time: "11:59 PM", location: "MLRIT Online Portal", type: "deadline" as const, category: "Academic" },
  { id: "4", title: "MLRIT Annual Day Celebration", date: "2026-04-15", time: "10:00 AM", location: "MLRIT Main Ground", type: "event" as const, category: "Cultural" },
  { id: "5", title: "Placement Drive — TCS @ MLRIT", date: "2026-04-20", time: "9:00 AM", location: "MLRIT Placement Cell", type: "event" as const, category: "Placement" },
  { id: "6", title: "End-Semester Exam", date: "2026-05-10", time: "9:00 AM", location: "MLRIT Exam Hall", type: "exam" as const, category: "Academic" },
];

export const studentNotifications = [
  { id: "1", message: "Mid-semester exam schedule has been published.", time: "30 min ago", read: false, priority: "urgent" as const },
  { id: "2", message: "Assignment for CS301 is due on March 30.", time: "2 hours ago", read: false, priority: "normal" as const },
  { id: "3", message: "New study material uploaded for Database Systems.", time: "5 hours ago", read: false, priority: "normal" as const },
  { id: "4", message: "Workshop registration open: AI in Education.", time: "1 day ago", read: true, priority: "normal" as const },
  { id: "5", message: "Your feedback has been submitted successfully.", time: "2 days ago", read: true, priority: "normal" as const },
];

export const studentAttendance = [
  { subject: "Data Structures", code: "CS301", attended: 28, total: 32, percentage: 87.5 },
  { subject: "Algorithms", code: "CS401", attended: 25, total: 30, percentage: 83.3 },
  { subject: "Database Systems", code: "CS302", attended: 27, total: 28, percentage: 96.4 },
  { subject: "Operating Systems", code: "CS303", attended: 22, total: 30, percentage: 73.3 },
  { subject: "Computer Networks", code: "CS304", attended: 26, total: 28, percentage: 92.9 },
];

export const studentCalendar = [
  { date: "2026-03-28", title: "Mid-Semester Exam — Data Structures", type: "exam" as const },
  { date: "2026-03-30", title: "Assignment Deadline — CS301", type: "deadline" as const },
  { date: "2026-04-02", title: "Workshop: AI in Education", type: "event" as const },
  { date: "2026-04-14", title: "Good Friday — Holiday", type: "holiday" as const },
  { date: "2026-04-15", title: "MLRIT Annual Day Celebration", type: "event" as const },
  { date: "2026-05-01", title: "May Day — Holiday", type: "holiday" as const },
  { date: "2026-05-10", title: "End-Semester Exam", type: "exam" as const },
  { date: "2026-05-25", title: "Summer Vacation Begins", type: "holiday" as const },
];

export const studentDownloads = [
  { id: "1", title: "Data Structures Notes — Unit 1", subject: "CS301", type: "PDF", uploadedBy: "Dr. Priya Sharma", date: "2026-03-10", size: "2.4 MB" },
  { id: "2", title: "Algorithm Design Techniques", subject: "CS401", type: "PDF", uploadedBy: "Dr. Priya Sharma", date: "2026-03-12", size: "1.8 MB" },
  { id: "3", title: "Database Systems Syllabus", subject: "CS302", type: "PDF", uploadedBy: "Dr. Anita Desai", date: "2026-02-15", size: "540 KB" },
  { id: "4", title: "OS Lab Manual", subject: "CS303", type: "PDF", uploadedBy: "Prof. Suresh Reddy", date: "2026-03-01", size: "3.1 MB" },
];

export const studentResults = [
  { semester: "5th Semester", sgpa: 8.4, subjects: [
    { name: "Software Engineering", code: "CS501", grade: "A", credits: 4 },
    { name: "Machine Learning", code: "CS502", grade: "A+", credits: 4 },
    { name: "Web Technology", code: "CS503", grade: "B+", credits: 3 },
    { name: "Cloud Computing", code: "CS504", grade: "A", credits: 3 },
  ]},
  { semester: "4th Semester", sgpa: 8.1, subjects: [
    { name: "Discrete Mathematics", code: "CS401", grade: "A", credits: 4 },
    { name: "Theory of Computation", code: "CS402", grade: "B+", credits: 3 },
    { name: "Computer Graphics", code: "CS403", grade: "A", credits: 3 },
    { name: "Microprocessors", code: "CS404", grade: "A+", credits: 4 },
  ]},
];
