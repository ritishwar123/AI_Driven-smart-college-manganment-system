import { FacultyLayout } from "@/components/FacultyLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { facultyTimetable } from "@/data/facultyMockData";
import { useState } from "react";
import { toast } from "sonner";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const times = ["9:00 AM", "10:00 AM", "11:00 AM", "2:00 PM"];

const FacultyTimetable = () => {
  const [view, setView] = useState<"week" | "day">("week");
  const [selectedDay, setSelectedDay] = useState("Monday");

  const getEntry = (day: string, time: string) =>
    facultyTimetable.find((e) => e.day === day && e.time === time);

  const handleDownload = () => toast.success("Timetable downloaded successfully!");

  return (
    <FacultyLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Timetable</h1>
            <p className="text-muted-foreground text-sm">Your personal class schedule</p>
          </div>
          <div className="flex gap-2">
            <Button variant={view === "week" ? "default" : "outline"} size="sm" onClick={() => setView("week")}>Week</Button>
            <Button variant={view === "day" ? "default" : "outline"} size="sm" onClick={() => setView("day")}>Day</Button>
            <Button variant="outline" size="sm" className="gap-1" onClick={handleDownload}>
              <Download className="h-4 w-4" /> Download
            </Button>
          </div>
        </div>

        {view === "day" && (
          <div className="flex gap-2 flex-wrap">
            {days.map((d) => (
              <Button key={d} variant={selectedDay === d ? "default" : "outline"} size="sm" onClick={() => setSelectedDay(d)}>{d}</Button>
            ))}
          </div>
        )}

        <Card>
          <CardContent className="p-0 overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b bg-muted/50">
                  <th className="p-3 text-left font-medium text-muted-foreground w-24">Time</th>
                  {(view === "week" ? days : [selectedDay]).map((day) => (
                    <th key={day} className="p-3 text-left font-medium text-muted-foreground">{day}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {times.map((time) => (
                  <tr key={time} className="border-b last:border-0">
                    <td className="p-3 font-medium text-muted-foreground whitespace-nowrap">{time}</td>
                    {(view === "week" ? days : [selectedDay]).map((day) => {
                      const entry = getEntry(day, time);
                      return (
                        <td key={day} className="p-3">
                          {entry ? (
                            <div className="p-2 rounded-lg bg-primary/5 border border-primary/10 space-y-1">
                              <p className="font-medium text-foreground">{entry.subject}</p>
                              <div className="flex gap-1 flex-wrap">
                                <Badge variant="outline" className="text-xs">{entry.room}</Badge>
                                <Badge variant="secondary" className="text-xs">Sec {entry.section}</Badge>
                                <Badge variant={entry.type === "Lab" ? "default" : "secondary"} className="text-xs">{entry.type}</Badge>
                              </div>
                            </div>
                          ) : (
                            <span className="text-muted-foreground">—</span>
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
    </FacultyLayout>
  );
};

export default FacultyTimetable;
