import { StudentLayout } from "@/components/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText } from "lucide-react";
import { studentDownloads } from "@/data/studentMockData";
import { useToast } from "@/hooks/use-toast";

export default function StudentDownloads() {
  const { toast } = useToast();

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Download Center</h1>
          <p className="text-sm text-muted-foreground mt-1">Access notes, syllabi, and study materials</p>
        </div>
        <Card>
          <CardHeader><CardTitle className="text-base">Available Materials</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            {studentDownloads.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50 hover:bg-muted transition-colors">
                <div className="flex items-center gap-3">
                  <div className="h-10 w-10 rounded-lg bg-primary/10 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-foreground">{item.title}</p>
                    <p className="text-xs text-muted-foreground">{item.subject} • {item.uploadedBy} • {item.size}</p>
                  </div>
                </div>
                <Button variant="ghost" size="icon" onClick={() => toast({ title: "Downloading", description: item.title })}>
                  <Download className="h-4 w-4" />
                </Button>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </StudentLayout>
  );
}
