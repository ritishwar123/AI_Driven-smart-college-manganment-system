import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { mockTimetable } from "@/data/mockData";
import { useState } from "react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const times = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM"];

const Timetable = () => {
  const [filterFaculty, setFilterFaculty] = useState("all");

  const filtered = filterFaculty === "all" ? mockTimetable : mockTimetable.filter((t) => t.faculty === filterFaculty);
  const faculties = [...new Set(mockTimetable.map((t) => t.faculty))];

  const getEntry = (day: string, time: string) => filtered.find((t) => t.day === day && t.time === time);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Department Timetable</h1>
            <p className="text-sm text-muted-foreground">Weekly schedule overview</p>
          </div>
          <Select value={filterFaculty} onValueChange={setFilterFaculty}>
            <SelectTrigger className="w-[220px]">
              <SelectValue placeholder="Filter by faculty" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Faculty</SelectItem>
              {faculties.map((f) => (
                <SelectItem key={f} value={f}>{f}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Card>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full min-w-[700px]">
              <thead>
                <tr className="border-b">
                  <th className="p-3 text-left text-xs font-semibold text-muted-foreground">Time</th>
                  {days.map((d) => (
                    <th key={d} className="p-3 text-left text-xs font-semibold text-muted-foreground">{d}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {times.map((time) => (
                  <tr key={time} className="border-b last:border-0">
                    <td className="p-3 text-sm font-medium">{time}</td>
                    {days.map((day) => {
                      const entry = getEntry(day, time);
                      return (
                        <td key={day} className="p-2">
                          {entry ? (
                            <div className="p-2.5 rounded-lg bg-primary/5 border border-primary/10 space-y-1">
                              <p className="text-xs font-semibold text-foreground">{entry.subject}</p>
                              <p className="text-[11px] text-muted-foreground">{entry.faculty}</p>
                              <div className="flex gap-1">
                                <Badge variant="outline" className="text-[10px] px-1.5 py-0">{entry.room}</Badge>
                                <Badge variant="secondary" className="text-[10px] px-1.5 py-0">Sec {entry.section}</Badge>
                              </div>
                            </div>
                          ) : (
                            <div className="p-2.5 text-center text-xs text-muted-foreground/40">—</div>
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
};

export default Timetable;
