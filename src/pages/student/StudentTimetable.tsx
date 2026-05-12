import { useState } from "react";
import { StudentLayout } from "@/components/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Download } from "lucide-react";
import { studentTimetable } from "@/data/studentMockData";
import { useToast } from "@/hooks/use-toast";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function StudentTimetable() {
  const [selectedDay, setSelectedDay] = useState("Monday");
  const { toast } = useToast();
  const currentDay = "Monday";

  const handleDownload = () => {
    toast({ title: "Download Started", description: "Your timetable PDF is being generated" });
  };

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">My Timetable</h1>
            <p className="text-sm text-muted-foreground mt-1">View your class schedule</p>
          </div>
          <Button variant="outline" className="gap-2" onClick={handleDownload}><Download className="h-4 w-4" /> Download</Button>
        </div>

        <Tabs defaultValue="week">
          <TabsList>
            <TabsTrigger value="week">Week View</TabsTrigger>
            <TabsTrigger value="day">Day View</TabsTrigger>
          </TabsList>

          <TabsContent value="week">
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b bg-muted/50">
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Day</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Time</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Subject</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden md:table-cell">Faculty</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground hidden sm:table-cell">Room</th>
                        <th className="px-4 py-3 text-left font-medium text-muted-foreground">Type</th>
                      </tr>
                    </thead>
                    <tbody>
                      {days.map((day) => {
                        const entries = studentTimetable.filter((t) => t.day === day);
                        return entries.map((entry, i) => (
                          <tr key={entry.id} className={`border-b hover:bg-muted/30 transition-colors ${day === currentDay ? "bg-primary/5" : ""}`}>
                            {i === 0 && <td className="px-4 py-3 font-medium text-foreground" rowSpan={entries.length}>{day} {day === currentDay && <Badge className="ml-1 text-[10px]">Today</Badge>}</td>}
                            <td className="px-4 py-3 text-muted-foreground">{entry.time}</td>
                            <td className="px-4 py-3 font-medium text-foreground">{entry.subject}</td>
                            <td className="px-4 py-3 text-muted-foreground hidden md:table-cell">{entry.faculty}</td>
                            <td className="px-4 py-3 text-muted-foreground hidden sm:table-cell">{entry.room}</td>
                            <td className="px-4 py-3"><Badge variant={entry.type === "Lab" ? "secondary" : "outline"}>{entry.type}</Badge></td>
                          </tr>
                        ));
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="day">
            <div className="flex gap-2 mb-4 flex-wrap">
              {days.map((day) => (
                <Button key={day} variant={selectedDay === day ? "default" : "outline"} size="sm" onClick={() => setSelectedDay(day)}>
                  {day.slice(0, 3)} {day === currentDay && "•"}
                </Button>
              ))}
            </div>
            <Card>
              <CardHeader><CardTitle className="text-base">{selectedDay}'s Classes</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {studentTimetable.filter((t) => t.day === selectedDay).length === 0 ? (
                  <p className="text-sm text-muted-foreground text-center py-6">No classes on {selectedDay}</p>
                ) : (
                  studentTimetable.filter((t) => t.day === selectedDay).map((entry) => (
                    <div key={entry.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div>
                        <p className="font-medium text-foreground">{entry.subject}</p>
                        <p className="text-xs text-muted-foreground">{entry.faculty} • {entry.room}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={entry.type === "Lab" ? "secondary" : "outline"}>{entry.type}</Badge>
                        <span className="text-sm text-muted-foreground">{entry.time}</span>
                      </div>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </StudentLayout>
  );
}
