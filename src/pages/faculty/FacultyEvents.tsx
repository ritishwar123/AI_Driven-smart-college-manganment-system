import { FacultyLayout } from "@/components/FacultyLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin, Clock } from "lucide-react";
import { facultyEvents, facultyNotifications } from "@/data/facultyMockData";

const typeColors: Record<string, string> = {
  meeting: "default",
  exam: "destructive",
  event: "secondary",
  deadline: "outline",
};

const FacultyEvents = () => {
  return (
    <FacultyLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Events & Notifications</h1>
          <p className="text-muted-foreground text-sm">Stay updated with department activities</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="text-lg font-semibold">Upcoming Events</h2>
            {facultyEvents.map((event) => (
              <Card key={event.id} className="hover:shadow-sm transition-shadow">
                <CardContent className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-primary/10">
                    <Calendar className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <p className="font-medium text-sm">{event.title}</p>
                      <Badge variant={typeColors[event.type] as any} className="text-xs">{event.type}</Badge>
                    </div>
                    <div className="flex flex-wrap gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {event.date} · {event.time}</span>
                      <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {event.location}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-4">
            <h2 className="text-lg font-semibold">Notifications</h2>
            <Card>
              <CardContent className="p-4 space-y-3">
                {facultyNotifications.map((n) => (
                  <div key={n.id} className={`p-3 rounded-lg text-sm ${n.read ? "bg-muted/30" : "bg-primary/5 border border-primary/10"}`}>
                    {!n.read && <div className="h-2 w-2 rounded-full bg-primary mb-1" />}
                    <p className={n.read ? "text-muted-foreground" : "text-foreground font-medium"}>{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{n.time}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </FacultyLayout>
  );
};

export default FacultyEvents;
