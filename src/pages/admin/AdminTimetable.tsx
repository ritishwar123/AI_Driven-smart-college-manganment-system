import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { mockTimetable } from "@/data/mockData";
import { useState } from "react";
import { Plus, AlertTriangle } from "lucide-react";

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];

export default function AdminTimetable() {
  const [dayFilter, setDayFilter] = useState("all");
  const filtered = dayFilter === "all" ? mockTimetable : mockTimetable.filter((t) => t.day === dayFilter);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Timetable Management</h1>
            <p className="text-muted-foreground">Create and manage class schedules across MLRIT</p>
          </div>
          <Button size="sm"><Plus className="h-4 w-4 mr-1" /> New Schedule</Button>
        </div>

        <Card className="border-amber-200 bg-amber-50/50">
          <CardContent className="p-4 flex items-center gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-500" />
            <div>
              <p className="text-sm font-medium">1 Schedule Conflict Detected</p>
              <p className="text-xs text-muted-foreground">CS-101 double-booked on Thursday 11 AM — click to resolve</p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <CardTitle className="text-base">Class Schedule</CardTitle>
              <Select value={dayFilter} onValueChange={setDayFilter}>
                <SelectTrigger className="w-[140px]"><SelectValue placeholder="Day" /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Days</SelectItem>
                  {days.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Day</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Faculty</TableHead>
                  <TableHead>Room</TableHead>
                  <TableHead>Section</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.map((t) => (
                  <TableRow key={t.id}>
                    <TableCell className="font-medium">{t.day}</TableCell>
                    <TableCell>{t.time}</TableCell>
                    <TableCell>{t.subject}</TableCell>
                    <TableCell>{t.faculty}</TableCell>
                    <TableCell><Badge variant="outline">{t.room}</Badge></TableCell>
                    <TableCell><Badge variant="secondary">{t.section}</Badge></TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
