import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { adminFeedbackItems } from "@/data/adminMockData";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, AlertCircle } from "lucide-react";

const statusConfig: Record<string, { icon: typeof CheckCircle; color: string; variant: "default" | "secondary" | "outline" }> = {
  open: { icon: AlertCircle, color: "text-amber-500", variant: "outline" },
  "in-progress": { icon: Clock, color: "text-blue-500", variant: "secondary" },
  resolved: { icon: CheckCircle, color: "text-emerald-500", variant: "default" },
};

export default function AdminFeedback() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Feedback & Grievances</h1>
          <p className="text-muted-foreground">Monitor and resolve student feedback at MLRIT</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {["open", "in-progress", "resolved"].map((s) => {
            const count = adminFeedbackItems.filter((f) => f.status === s).length;
            const cfg = statusConfig[s];
            return (
              <Card key={s}>
                <CardContent className="p-5 flex items-center gap-3">
                  <cfg.icon className={`h-6 w-6 ${cfg.color}`} />
                  <div>
                    <p className="text-2xl font-bold">{count}</p>
                    <p className="text-sm text-muted-foreground capitalize">{s.replace("-", " ")}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">All Feedback</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student</TableHead>
                  <TableHead>Category</TableHead>
                  <TableHead>Subject</TableHead>
                  <TableHead>Date</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {adminFeedbackItems.map((f) => {
                  const cfg = statusConfig[f.status];
                  return (
                    <TableRow key={f.id}>
                      <TableCell className="font-medium">{f.student}</TableCell>
                      <TableCell><Badge variant="secondary">{f.category}</Badge></TableCell>
                      <TableCell>{f.subject}</TableCell>
                      <TableCell>{f.date}</TableCell>
                      <TableCell><Badge variant={cfg.variant} className="capitalize">{f.status.replace("-", " ")}</Badge></TableCell>
                      <TableCell className="text-right">
                        {f.status !== "resolved" && <Button variant="ghost" size="sm">Resolve</Button>}
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
