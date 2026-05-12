import { StudentLayout } from "@/components/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { studentCalendar } from "@/data/studentMockData";

const typeColors: Record<string, string> = {
  exam: "destructive",
  deadline: "secondary",
  event: "default",
  holiday: "outline",
};

export default function StudentCalendar() {
  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Academic Calendar</h1>
          <p className="text-sm text-muted-foreground mt-1">Semester schedule, exams, and holidays</p>
        </div>

        <div className="flex gap-2 flex-wrap">
          {Object.entries(typeColors).map(([type, variant]) => (
            <Badge key={type} variant={variant as any} className="capitalize">{type}</Badge>
          ))}
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">Upcoming Dates</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {studentCalendar.map((item) => (
              <div key={item.date + item.title} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className="flex items-center gap-4">
                  <div className="text-center min-w-[50px]">
                    <p className="text-lg font-bold text-foreground">{new Date(item.date).getDate()}</p>
                    <p className="text-xs text-muted-foreground">{new Date(item.date).toLocaleString("default", { month: "short" })}</p>
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.date}</p>
                  </div>
                </div>
                <Badge variant={typeColors[item.type] as any} className="capitalize">{item.type}</Badge>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </StudentLayout>
  );
}
