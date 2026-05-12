import { StudentLayout } from "@/components/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { studentResults } from "@/data/studentMockData";
import { Award } from "lucide-react";

export default function StudentResults() {
  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Exam Results</h1>
          <p className="text-sm text-muted-foreground mt-1">View your semester-wise performance</p>
        </div>

        {studentResults.map((sem) => (
          <Card key={sem.semester} className="card-hover">
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Award className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <CardTitle className="text-base">{sem.semester}</CardTitle>
                  <p className="text-xs text-muted-foreground">SGPA: {sem.sgpa}</p>
                </div>
              </div>
              <Badge className="text-lg px-3 py-1">{sem.sgpa}</Badge>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b bg-muted/50">
                      <th className="px-3 py-2 text-left font-medium text-muted-foreground">Code</th>
                      <th className="px-3 py-2 text-left font-medium text-muted-foreground">Subject</th>
                      <th className="px-3 py-2 text-left font-medium text-muted-foreground">Credits</th>
                      <th className="px-3 py-2 text-left font-medium text-muted-foreground">Grade</th>
                    </tr>
                  </thead>
                  <tbody>
                    {sem.subjects.map((sub) => (
                      <tr key={sub.code} className="border-b hover:bg-muted/30 transition-colors">
                        <td className="px-3 py-2 text-muted-foreground">{sub.code}</td>
                        <td className="px-3 py-2 font-medium text-foreground">{sub.name}</td>
                        <td className="px-3 py-2 text-muted-foreground">{sub.credits}</td>
                        <td className="px-3 py-2"><Badge variant={sub.grade.startsWith("A") ? "default" : "secondary"}>{sub.grade}</Badge></td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </StudentLayout>
  );
}
