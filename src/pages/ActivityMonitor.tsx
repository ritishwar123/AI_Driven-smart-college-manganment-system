import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockRecentActivity, mockTimetable } from "@/data/mockData";
import { Activity, Clock } from "lucide-react";

const ActivityMonitor = () => {
  const todayClasses = mockTimetable.filter((t) => t.day === "Monday");

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Activity Monitor</h1>
          <p className="text-sm text-muted-foreground">Track ongoing classes and recent updates</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card>
            <div className="p-5 border-b flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <h3 className="font-semibold text-sm">Today's Classes</h3>
            </div>
            <CardContent className="p-4 space-y-2">
              {todayClasses.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                  <div>
                    <p className="text-sm font-medium">{c.subject}</p>
                    <p className="text-xs text-muted-foreground">{c.faculty} · {c.room}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">{c.time}</Badge>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <div className="p-5 border-b flex items-center gap-2">
              <Activity className="h-4 w-4 text-primary" />
              <h3 className="font-semibold text-sm">Recent Updates</h3>
            </div>
            <CardContent className="p-4 space-y-2">
              {mockRecentActivity.map((item) => (
                <div key={item.id} className="flex items-start gap-3 p-3 rounded-lg hover:bg-muted/50 transition-colors">
                  <div className={`mt-1 h-2 w-2 rounded-full shrink-0 ${item.type === "success" ? "bg-success" : item.type === "warning" ? "bg-warning" : "bg-info"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium">{item.action}</p>
                    <p className="text-xs text-muted-foreground truncate">{item.detail}</p>
                  </div>
                  <span className="text-[11px] text-muted-foreground shrink-0">{item.time}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ActivityMonitor;
