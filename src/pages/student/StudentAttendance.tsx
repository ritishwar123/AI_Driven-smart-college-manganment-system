import { StudentLayout } from "@/components/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { studentAttendance } from "@/data/studentMockData";

export default function StudentAttendance() {
  const overall = studentAttendance.reduce((a, b) => a + b.percentage, 0) / studentAttendance.length;

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
          <p className="text-sm text-muted-foreground mt-1">Track your class attendance</p>
        </div>

        <Card className="card-hover">
          <CardHeader className="pb-2"><CardTitle className="text-base">Overall Attendance</CardTitle></CardHeader>
          <CardContent>
            <div className="flex items-center gap-4">
              <div className="text-3xl font-bold text-foreground">{overall.toFixed(1)}%</div>
              <Progress value={overall} className="flex-1 h-3" />
              <Badge variant={overall >= 75 ? "default" : "destructive"}>{overall >= 75 ? "On Track" : "Low"}</Badge>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {studentAttendance.map((att) => (
            <Card key={att.code} className="card-hover">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-sm font-semibold">{att.subject}</CardTitle>
                  <Badge variant={att.percentage >= 75 ? "outline" : "destructive"} className="text-xs">{att.percentage.toFixed(1)}%</Badge>
                </div>
                <p className="text-xs text-muted-foreground">{att.code}</p>
              </CardHeader>
              <CardContent>
                <Progress value={att.percentage} className={`h-2 ${att.percentage < 75 ? "[&>div]:bg-destructive" : ""}`} />
                <p className="text-xs text-muted-foreground mt-2">{att.attended} / {att.total} classes attended</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </StudentLayout>
  );
}
