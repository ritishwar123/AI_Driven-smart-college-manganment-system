import { StudentLayout } from "@/components/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BookOpen, Clock, MapPin, User } from "lucide-react";
import { studentSubjects } from "@/data/studentMockData";
import { motion } from "framer-motion";

export default function StudentSubjects() {
  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Subjects</h1>
          <p className="text-sm text-muted-foreground mt-1">6th Semester — {studentSubjects.length} subjects enrolled</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {studentSubjects.map((sub, i) => (
            <motion.div key={sub.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
              <Card className="card-hover h-full">
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <BookOpen className="h-5 w-5 text-primary" />
                    </div>
                    <Badge variant="outline">{sub.credits} Credits</Badge>
                  </div>
                  <CardTitle className="text-base mt-3">{sub.name}</CardTitle>
                  <p className="text-xs text-muted-foreground">{sub.code}</p>
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground"><User className="h-3.5 w-3.5" /> {sub.faculty}</div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground"><Clock className="h-3.5 w-3.5" /> {sub.schedule}</div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground"><MapPin className="h-3.5 w-3.5" /> {sub.room}</div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </StudentLayout>
  );
}
