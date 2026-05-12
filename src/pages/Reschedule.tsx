import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockTimetable, mockFaculty } from "@/data/mockData";
import { RefreshCw, ArrowRight } from "lucide-react";
import { toast } from "sonner";

const Reschedule = () => {
  const handleReschedule = (id: string) => {
    toast.success("Class rescheduled successfully. Substitute assigned.");
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">One-Click Rescheduling</h1>
          <p className="text-sm text-muted-foreground">Quickly adjust timetable when faculty is unavailable</p>
        </div>

        <Card>
          <CardContent className="p-5 space-y-3">
            <h3 className="font-semibold text-sm text-muted-foreground">Classes Affected by Leaves</h3>
            {mockTimetable.slice(0, 5).map((entry) => {
              const sub = mockFaculty.find((f) => f.name !== entry.faculty);
              return (
                <div key={entry.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 rounded-lg border">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{entry.subject}</p>
                    <p className="text-xs text-muted-foreground">{entry.day} · {entry.time} · {entry.room}</p>
                    <p className="text-xs text-muted-foreground">Original: {entry.faculty}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="text-xs text-muted-foreground flex items-center gap-1">
                      <span>Suggested: {sub?.name}</span>
                      <ArrowRight className="h-3 w-3" />
                    </div>
                    <Button size="sm" onClick={() => handleReschedule(entry.id)}>
                      <RefreshCw className="h-3.5 w-3.5 mr-1" /> Reschedule
                    </Button>
                  </div>
                </div>
              );
            })}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Reschedule;
