import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FolderOpen, Upload, FileText, Download } from "lucide-react";

const documents = [
  { name: "Academic Calendar 2025-26", type: "PDF", size: "2.4 MB", uploaded: "2026-01-15" },
  { name: "Examination Guidelines", type: "PDF", size: "1.1 MB", uploaded: "2026-02-20" },
  { name: "Fee Structure 2025-26", type: "PDF", size: "580 KB", uploaded: "2026-01-10" },
  { name: "Student Handbook", type: "PDF", size: "4.2 MB", uploaded: "2025-07-01" },
  { name: "Anti-Ragging Policy", type: "PDF", size: "320 KB", uploaded: "2025-07-01" },
  { name: "Placement Brochure", type: "PDF", size: "8.5 MB", uploaded: "2025-12-01" },
];

export default function AdminContent() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Content Management</h1>
            <p className="text-muted-foreground">Manage documents, notices, and study materials</p>
          </div>
          <Button size="sm"><Upload className="h-4 w-4 mr-1" /> Upload Document</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {documents.map((d, i) => (
            <Card key={i} className="card-hover">
              <CardContent className="p-5">
                <div className="flex items-start gap-3">
                  <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center shrink-0">
                    <FileText className="h-5 w-5 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm truncate">{d.name}</p>
                    <p className="text-xs text-muted-foreground">{d.type} · {d.size}</p>
                    <p className="text-xs text-muted-foreground">Uploaded: {d.uploaded}</p>
                  </div>
                  <Button variant="ghost" size="icon" className="h-8 w-8 shrink-0"><Download className="h-4 w-4" /></Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}
