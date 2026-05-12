import { FacultyLayout } from "@/components/FacultyLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { ClipboardList, Check, X, Download } from "lucide-react";
import { facultyAttendance, facultySubjects } from "@/data/facultyMockData";
import { useState } from "react";
import { toast } from "sonner";

const FacultyAttendance = () => {
  const [selectedSubject, setSelectedSubject] = useState("all");

  const filtered = selectedSubject === "all"
    ? facultyAttendance
    : facultyAttendance.filter((a) => a.subject.includes(selectedSubject));

  return (
    <FacultyLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Attendance</h1>
            <p className="text-muted-foreground text-sm">View and manage student attendance</p>
          </div>
          <div className="flex gap-2">
            <Select value={selectedSubject} onValueChange={setSelectedSubject}>
              <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Subjects</SelectItem>
                {facultySubjects.map((s) => (
                  <SelectItem key={s.id} value={s.name}>{s.name} ({s.section})</SelectItem>
                ))}
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="gap-1" onClick={() => toast.success("Attendance report exported!")}>
              <Download className="h-4 w-4" /> Export
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((record) => {
            const pct = Math.round((record.present / record.total) * 100);
            return (
              <Card key={record.id}>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-base">{record.subject}</CardTitle>
                    <Badge variant="outline" className="text-xs">Sec {record.section}</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">{record.date}</p>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div className="flex items-center justify-between text-sm">
                    <span className="flex items-center gap-1 text-success"><Check className="h-4 w-4" /> Present: {record.present}</span>
                    <span className="flex items-center gap-1 text-destructive"><X className="h-4 w-4" /> Absent: {record.absent}</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full transition-all" style={{ width: `${pct}%` }} />
                  </div>
                  <p className="text-xs text-muted-foreground text-right">{pct}% attendance</p>
                  <Button size="sm" className="w-full" onClick={() => toast.success(`Attendance marked for ${record.subject} Section ${record.section}`)}>
                    <ClipboardList className="h-4 w-4 mr-1" /> Mark Today
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </FacultyLayout>
  );
};

export default FacultyAttendance;
