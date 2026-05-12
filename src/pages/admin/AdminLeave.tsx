import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { mockLeaveRequests } from "@/data/mockData";
import { CheckCircle, XCircle } from "lucide-react";

const statusVariant: Record<string, "default" | "secondary" | "destructive" | "outline"> = {
  pending: "outline", approved: "default", rejected: "destructive",
};

export default function AdminLeave() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Leave Management Control</h1>
          <p className="text-muted-foreground">View and override faculty leave requests at MLRIT</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { label: "Pending", count: mockLeaveRequests.filter((l) => l.status === "pending").length, color: "text-amber-600" },
            { label: "Approved", count: mockLeaveRequests.filter((l) => l.status === "approved").length, color: "text-emerald-600" },
            { label: "Rejected", count: mockLeaveRequests.filter((l) => l.status === "rejected").length, color: "text-red-600" },
          ].map((s) => (
            <Card key={s.label}>
              <CardContent className="p-5 text-center">
                <p className={`text-3xl font-bold ${s.color}`}>{s.count}</p>
                <p className="text-sm text-muted-foreground">{s.label}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">All Leave Requests</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Faculty</TableHead>
                  <TableHead>Type</TableHead>
                  <TableHead>From</TableHead>
                  <TableHead>To</TableHead>
                  <TableHead>Days</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {mockLeaveRequests.map((l) => (
                  <TableRow key={l.id}>
                    <TableCell className="font-medium">{l.faculty}</TableCell>
                    <TableCell>{l.type}</TableCell>
                    <TableCell>{l.from}</TableCell>
                    <TableCell>{l.to}</TableCell>
                    <TableCell>{l.days}</TableCell>
                    <TableCell><Badge variant={statusVariant[l.status]}>{l.status}</Badge></TableCell>
                    <TableCell className="text-right space-x-1">
                      {l.status === "pending" && (
                        <>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-emerald-600"><CheckCircle className="h-4 w-4" /></Button>
                          <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive"><XCircle className="h-4 w-4" /></Button>
                        </>
                      )}
                    </TableCell>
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
