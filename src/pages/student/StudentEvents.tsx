import { useState } from "react";
import { StudentLayout } from "@/components/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { studentEvents, studentNotifications } from "@/data/studentMockData";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Bell, Calendar, MapPin } from "lucide-react";

export default function StudentEvents() {
  const [filter, setFilter] = useState("all");
  const categories = ["all", ...new Set(studentEvents.map((e) => e.category))];
  const filtered = filter === "all" ? studentEvents : studentEvents.filter((e) => e.category === filter);

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Events & Notifications</h1>
          <p className="text-sm text-muted-foreground mt-1">Stay updated with campus activities</p>
        </div>

        <Tabs defaultValue="events">
          <TabsList>
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="events">
            <div className="flex gap-2 mb-4 flex-wrap">
              {categories.map((c) => (
                <Button key={c} variant={filter === c ? "default" : "outline"} size="sm" className="capitalize" onClick={() => setFilter(c)}>{c}</Button>
              ))}
            </div>
            <div className="space-y-3">
              {filtered.map((evt) => (
                <Card key={evt.id} className="card-hover">
                  <CardContent className="flex items-center justify-between p-4">
                    <div className="flex items-center gap-4">
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Calendar className="h-6 w-6 text-primary" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground">{evt.title}</p>
                        <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                          <span>{evt.date} • {evt.time}</span>
                          <span className="flex items-center gap-1"><MapPin className="h-3 w-3" />{evt.location}</span>
                        </div>
                      </div>
                    </div>
                    <Badge variant={evt.type === "exam" ? "destructive" : evt.type === "deadline" ? "secondary" : "outline"} className="capitalize">{evt.category}</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="notifications">
            <div className="space-y-2">
              {studentNotifications.map((n) => (
                <Card key={n.id} className={`card-hover ${!n.read ? "border-primary/30 bg-primary/5" : ""}`}>
                  <CardContent className="flex items-center gap-3 p-4">
                    <Bell className={`h-4 w-4 shrink-0 ${n.priority === "urgent" ? "text-destructive" : "text-muted-foreground"}`} />
                    <div className="flex-1">
                      <p className="text-sm text-foreground">{n.message}</p>
                      <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                    </div>
                    {!n.read && <div className="h-2 w-2 rounded-full bg-primary shrink-0" />}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </StudentLayout>
  );
}
