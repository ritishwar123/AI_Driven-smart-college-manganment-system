import { FacultyLayout } from "@/components/FacultyLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Users, Clock, MapPin } from "lucide-react";
import { facultySubjects } from "@/data/facultyMockData";

const FacultySubjects = () => {
  return (
    <FacultyLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Subjects</h1>
          <p className="text-muted-foreground text-sm">Subjects assigned this semester</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {facultySubjects.map((subject) => (
            <Card key={subject.id} className="hover:shadow-md transition-shadow">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="text-base">{subject.name}</CardTitle>
                    <p className="text-xs text-muted-foreground mt-1">{subject.code} · Section {subject.section}</p>
                  </div>
                  <Badge variant="outline" className="text-xs">{subject.semester}</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Users className="h-4 w-4" />
                  <span>{subject.students} students</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" />
                  <span>{subject.schedule}</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <MapPin className="h-4 w-4" />
                  <span>{subject.room}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </FacultyLayout>
  );
};

export default FacultySubjects;
