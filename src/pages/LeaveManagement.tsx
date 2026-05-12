import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockLeaveRequests } from "@/data/mockData";
import { CheckCircle, XCircle } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

const statusStyles = {
  pending: "bg-warning/10 text-warning border-warning/20",
  approved: "bg-success/10 text-success border-success/20",
  rejected: "bg-destructive/10 text-destructive border-destructive/20",
};

const LeaveManagement = () => {
  const [leaves, setLeaves] = useState(mockLeaveRequests);

  const handleAction = (id: string, action: "approved" | "rejected") => {
    setLeaves((prev) => prev.map((l) => (l.id === id ? { ...l, status: action } : l)));
    toast.success(`Leave ${action} successfully`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Leave Management</h1>
          <p className="text-sm text-muted-foreground">Review and manage faculty leave requests</p>
        </div>

        <div className="grid gap-4">
          {leaves.map((leave) => (
            <Card key={leave.id} className="card-hover">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-semibold text-sm">{leave.faculty}</h3>
                      <Badge className={`text-xs ${statusStyles[leave.status]}`} variant="outline">{leave.status}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{leave.type} · {leave.from} to {leave.to} ({leave.days} day{leave.days > 1 ? "s" : ""})</p>
                    <p className="text-xs text-muted-foreground">Reason: {leave.reason}</p>
                    <p className="text-[11px] text-muted-foreground/60">Applied: {leave.appliedOn}</p>
                  </div>
                  {leave.status === "pending" && (
                    <div className="flex gap-2 shrink-0">
                      <Button size="sm" onClick={() => handleAction(leave.id, "approved")} className="bg-success hover:bg-success/90 text-success-foreground">
                        <CheckCircle className="h-4 w-4 mr-1" /> Approve
                      </Button>
                      <Button size="sm" variant="outline" onClick={() => handleAction(leave.id, "rejected")} className="text-destructive border-destructive/30 hover:bg-destructive/10">
                        <XCircle className="h-4 w-4 mr-1" /> Reject
                      </Button>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default LeaveManagement;
