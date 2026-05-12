import { FacultyLayout } from "@/components/FacultyLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { FileText, Plus, ArrowRight } from "lucide-react";
import { facultyLeaves } from "@/data/facultyMockData";
import { useState } from "react";
import { toast } from "sonner";

const statusStyles: Record<string, string> = {
  approved: "bg-emerald-50 text-emerald-700 border-emerald-200",
  pending: "bg-amber-50 text-amber-700 border-amber-200",
  rejected: "bg-red-50 text-red-700 border-red-200",
};

const FacultyLeave = () => {
  const [showForm, setShowForm] = useState(false);
  const [leaves, setLeaves] = useState(facultyLeaves);

  const handleApply = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const newLeave = {
      id: String(leaves.length + 1),
      type: formData.get("type") as string,
      from: formData.get("from") as string,
      to: formData.get("to") as string,
      days: 1,
      reason: formData.get("reason") as string,
      status: "pending" as const,
      appliedOn: new Date().toISOString().split("T")[0],
      substitute: null,
    };
    setLeaves([newLeave, ...leaves]);
    setShowForm(false);
    toast.success("Leave application submitted! A substitute will be assigned automatically.");
  };

  return (
    <FacultyLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h1 className="text-2xl font-bold text-foreground">Leave Management</h1>
            <p className="text-muted-foreground text-sm">Apply for leave and view history</p>
          </div>
          <Button className="gap-2" onClick={() => setShowForm(!showForm)}>
            <Plus className="h-4 w-4" /> Apply Leave
          </Button>
        </div>

        {showForm && (
          <Card>
            <CardHeader>
              <CardTitle className="text-base">New Leave Application</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleApply} className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Leave Type</label>
                  <Select name="type" required>
                    <SelectTrigger><SelectValue placeholder="Select type" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Casual Leave">Casual Leave</SelectItem>
                      <SelectItem value="Medical Leave">Medical Leave</SelectItem>
                      <SelectItem value="Academic Leave">Academic Leave</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">From Date</label>
                  <Input type="date" name="from" required />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">To Date</label>
                  <Input type="date" name="to" required />
                </div>
                <div className="sm:col-span-2 space-y-2">
                  <label className="text-sm font-medium">Reason</label>
                  <Textarea name="reason" placeholder="Reason for leave..." required />
                </div>
                <div className="sm:col-span-2 flex gap-2">
                  <Button type="submit">Submit</Button>
                  <Button type="button" variant="outline" onClick={() => setShowForm(false)}>Cancel</Button>
                </div>
              </form>
            </CardContent>
          </Card>
        )}

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Leave History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {leaves.map((leave) => (
                <div key={leave.id} className="flex flex-col sm:flex-row sm:items-center justify-between p-4 rounded-lg border gap-3">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <FileText className="h-4 w-4 text-primary" />
                      <span className="font-medium text-sm">{leave.type}</span>
                      <Badge className={`text-xs border ${statusStyles[leave.status]}`}>{leave.status}</Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{leave.from} to {leave.to} · {leave.days} day{leave.days > 1 ? "s" : ""}</p>
                    <p className="text-xs text-muted-foreground mt-1">{leave.reason}</p>
                    {leave.substitute && (
                      <p className="text-xs text-primary mt-1 flex items-center gap-1">
                        <ArrowRight className="h-3 w-3" /> Substitute: {leave.substitute}
                      </p>
                    )}
                  </div>
                  <span className="text-xs text-muted-foreground shrink-0">Applied: {leave.appliedOn}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </FacultyLayout>
  );
};

export default FacultyLeave;
