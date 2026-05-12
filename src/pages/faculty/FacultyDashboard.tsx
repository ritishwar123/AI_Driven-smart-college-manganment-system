import { FacultyLayout } from "@/components/FacultyLayout";
import { StatCard } from "@/components/StatCard";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, Bell, BookOpen, FileText, ArrowRight } from "lucide-react";
import { facultyTimetable, facultyLeaves, facultyNotifications, facultyEvents } from "@/data/facultyMockData";
import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";

const FacultyDashboard = () => {
  const navigate = useNavigate();
  const todayClasses = facultyTimetable.filter((c) => c.day === "Monday");
  const pendingLeaves = facultyLeaves.filter((l) => l.status === "pending");
  const unreadNotifs = facultyNotifications.filter((n) => !n.read);

  return (
    <FacultyLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Welcome to Campus Connect</h1>
          <p className="text-muted-foreground text-sm">MLRIT Faculty Portal · Dr. Priya Sharma</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Today's Classes" value={todayClasses.length} icon={BookOpen} change="Monday" changeType="neutral" color="primary" />
          <StatCard title="Pending Leaves" value={pendingLeaves.length} icon={FileText} change={pendingLeaves.length > 0 ? "Awaiting approval" : "All clear"} changeType={pendingLeaves.length > 0 ? "negative" : "positive"} color="warning" />
          <StatCard title="Notifications" value={unreadNotifs.length} icon={Bell} change="Unread" changeType="neutral" color="secondary" />
          <StatCard title="Weekly Hours" value={18} icon={Clock} change="of 20 max" changeType="neutral" color="primary" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Today's Schedule */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">Today's Schedule</CardTitle>
              <Button variant="ghost" size="sm" className="text-xs gap-1" onClick={() => navigate("/faculty/timetable")}>
                View All <ArrowRight className="h-3 w-3" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              {todayClasses.length === 0 ? (
                <p className="text-sm text-muted-foreground">No classes today.</p>
              ) : (
                todayClasses.map((cls) => (
                  <motion.div key={cls.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                        <Clock className="h-4 w-4 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm font-medium">{cls.subject}</p>
                        <p className="text-xs text-muted-foreground">{cls.time} · {cls.room} · Section {cls.section}</p>
                      </div>
                    </div>
                    <Badge variant={cls.type === "Lab" ? "secondary" : "outline"} className="text-xs">{cls.type}</Badge>
                  </motion.div>
                ))
              )}
            </CardContent>
          </Card>

          {/* Quick Actions + Notifications */}
          <div className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Quick Actions</CardTitle>
              </CardHeader>
              <CardContent className="grid grid-cols-2 gap-3">
                <Button variant="outline" className="h-auto py-3 flex flex-col gap-1" onClick={() => navigate("/faculty/leave")}>
                  <FileText className="h-5 w-5 text-primary" />
                  <span className="text-xs">Apply Leave</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 flex flex-col gap-1" onClick={() => navigate("/faculty/timetable")}>
                  <Calendar className="h-5 w-5 text-primary" />
                  <span className="text-xs">View Timetable</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 flex flex-col gap-1" onClick={() => navigate("/faculty/attendance")}>
                  <BookOpen className="h-5 w-5 text-primary" />
                  <span className="text-xs">Mark Attendance</span>
                </Button>
                <Button variant="outline" className="h-auto py-3 flex flex-col gap-1" onClick={() => navigate("/faculty/events")}>
                  <Bell className="h-5 w-5 text-primary" />
                  <span className="text-xs">Events</span>
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-base">Recent Notifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                {facultyNotifications.slice(0, 3).map((n) => (
                  <div key={n.id} className={`p-3 rounded-lg text-sm ${n.read ? "bg-muted/30" : "bg-primary/5 border border-primary/10"}`}>
                    <p className={n.read ? "text-muted-foreground" : "text-foreground font-medium"}>{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Upcoming Events */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Upcoming Events</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {facultyEvents.slice(0, 3).map((event) => (
                <div key={event.id} className="p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant={event.type === "exam" ? "destructive" : event.type === "meeting" ? "default" : "secondary"} className="text-xs">{event.type}</Badge>
                  </div>
                  <p className="text-sm font-medium">{event.title}</p>
                  <p className="text-xs text-muted-foreground mt-1">{event.date} · {event.time}</p>
                  <p className="text-xs text-muted-foreground">{event.location}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </FacultyLayout>
  );
};

export default FacultyDashboard;
