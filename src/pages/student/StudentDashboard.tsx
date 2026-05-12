import { StudentLayout } from "@/components/StudentLayout";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { BookOpen, Calendar, Bell, ClipboardList, FileText, Download } from "lucide-react";
import { studentTimetable, studentNotifications, studentEvents } from "@/data/studentMockData";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";

export default function StudentDashboard() {
  const today = "Monday";
  const todayClasses = studentTimetable.filter((t) => t.day === today);
  const unread = studentNotifications.filter((n) => !n.read).length;
  const upcomingEvents = studentEvents.slice(0, 3);

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome to Campus Connect 👋</h1>
          <p className="text-muted-foreground text-sm mt-1">MLRIT Student Portal · Here's what's happening today, Rahul</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard title="Today's Classes" value={todayClasses.length.toString()} icon={BookOpen} change="Classes scheduled today" />
          <StatCard title="Upcoming Events" value={upcomingEvents.length.toString()} icon={Calendar} change="Events this month" />
          <StatCard title="Notifications" value={unread.toString()} icon={Bell} change="Unread notifications" color="warning" />
          <StatCard title="Attendance" value="86.7%" icon={ClipboardList} change="Overall average" color="success" />
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {/* Today's Schedule */}
          <Card className="card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-base font-semibold">Today's Schedule</CardTitle>
              <Link to="/student/timetable"><Button variant="ghost" size="sm" className="text-xs">View Full</Button></Link>
            </CardHeader>
            <CardContent className="space-y-3">
              {todayClasses.length === 0 ? (
                <p className="text-sm text-muted-foreground py-4 text-center">No classes today 🎉</p>
              ) : (
                todayClasses.map((cls, i) => (
                  <motion.div key={cls.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.1 }} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <BookOpen className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium text-foreground">{cls.subject}</p>
                        <p className="text-xs text-muted-foreground">{cls.faculty} • {cls.room}</p>
                      </div>
                    </div>
                    <Badge variant={cls.type === "Lab" ? "secondary" : "outline"}>{cls.time}</Badge>
                  </motion.div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Quick Actions + Events */}
          <div className="space-y-6">
            <Card className="card-hover">
              <CardHeader className="pb-2">
                <CardTitle className="text-base font-semibold">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                <Link to="/student/timetable"><Button variant="outline" className="w-full gap-2 h-auto py-3 flex-col"><Calendar className="h-5 w-5" /><span className="text-xs">View Timetable</span></Button></Link>
                <Link to="/student/attendance"><Button variant="outline" className="w-full gap-2 h-auto py-3 flex-col"><ClipboardList className="h-5 w-5" /><span className="text-xs">Attendance</span></Button></Link>
                <Link to="/student/feedback"><Button variant="outline" className="w-full gap-2 h-auto py-3 flex-col"><FileText className="h-5 w-5" /><span className="text-xs">Feedback</span></Button></Link>
                <Link to="/student/downloads"><Button variant="outline" className="w-full gap-2 h-auto py-3 flex-col"><Download className="h-5 w-5" /><span className="text-xs">Downloads</span></Button></Link>
              </CardContent>
            </Card>

            <Card className="card-hover">
              <CardHeader className="flex flex-row items-center justify-between pb-2">
                <CardTitle className="text-base font-semibold">Upcoming Events</CardTitle>
                <Link to="/student/events"><Button variant="ghost" size="sm" className="text-xs">View All</Button></Link>
              </CardHeader>
              <CardContent className="space-y-2">
                {upcomingEvents.map((evt) => (
                  <div key={evt.id} className="flex items-center justify-between p-2 rounded-md hover:bg-muted/50 transition-colors">
                    <div>
                      <p className="text-sm font-medium text-foreground">{evt.title}</p>
                      <p className="text-xs text-muted-foreground">{evt.date} • {evt.time}</p>
                    </div>
                    <Badge variant={evt.type === "exam" ? "destructive" : evt.type === "deadline" ? "secondary" : "outline"} className="text-[10px]">{evt.type}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </StudentLayout>
  );
}
