import { useState } from "react";
import { StudentLayout } from "@/components/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Send, CheckCircle, Clock, XCircle } from "lucide-react";

const pastFeedback = [
  { id: "1", subject: "Library Timing", category: "Facilities", status: "resolved" as const, date: "2026-03-10" },
  { id: "2", subject: "Lab Equipment Issue", category: "Academic", status: "in-progress" as const, date: "2026-03-18" },
  { id: "3", subject: "Canteen Quality", category: "General", status: "pending" as const, date: "2026-03-22" },
];

export default function StudentFeedback() {
  const [subject, setSubject] = useState("");
  const [category, setCategory] = useState("");
  const [message, setMessage] = useState("");
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim() || !category || !message.trim()) {
      toast({ title: "Error", description: "Please fill in all fields", variant: "destructive" });
      return;
    }
    toast({ title: "Feedback Submitted", description: "Your feedback has been recorded successfully" });
    setSubject(""); setCategory(""); setMessage("");
  };

  const statusIcon = { resolved: CheckCircle, "in-progress": Clock, pending: XCircle };
  const statusVariant = { resolved: "default" as const, "in-progress": "secondary" as const, pending: "outline" as const };

  return (
    <StudentLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Feedback & Grievances</h1>
          <p className="text-sm text-muted-foreground mt-1">Submit and track your feedback</p>
        </div>

        <Tabs defaultValue="submit">
          <TabsList>
            <TabsTrigger value="submit">Submit Feedback</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
          </TabsList>

          <TabsContent value="submit">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">New Feedback</CardTitle>
                <CardDescription>Your feedback will be reviewed by the administration</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Subject</Label>
                    <Input placeholder="Brief title for your feedback" value={subject} onChange={(e) => setSubject(e.target.value)} maxLength={100} />
                  </div>
                  <div className="space-y-2">
                    <Label>Category</Label>
                    <Select value={category} onValueChange={setCategory}>
                      <SelectTrigger><SelectValue placeholder="Select category" /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="academic">Academic</SelectItem>
                        <SelectItem value="facilities">Facilities</SelectItem>
                        <SelectItem value="hostel">Hostel</SelectItem>
                        <SelectItem value="general">General</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label>Details</Label>
                    <Textarea placeholder="Describe your feedback in detail..." value={message} onChange={(e) => setMessage(e.target.value)} rows={5} maxLength={1000} />
                  </div>
                  <Button type="submit" className="gap-2"><Send className="h-4 w-4" /> Submit Feedback</Button>
                </form>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history">
            <Card>
              <CardHeader><CardTitle className="text-base">Past Submissions</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                {pastFeedback.map((fb) => {
                  const Icon = statusIcon[fb.status];
                  return (
                    <div key={fb.id} className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <div className="flex items-center gap-3">
                        <Icon className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <p className="text-sm font-medium text-foreground">{fb.subject}</p>
                          <p className="text-xs text-muted-foreground">{fb.category} • {fb.date}</p>
                        </div>
                      </div>
                      <Badge variant={statusVariant[fb.status]} className="capitalize">{fb.status}</Badge>
                    </div>
                  );
                })}
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </StudentLayout>
  );
}
