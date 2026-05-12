import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, MessageSquare, Users, TrendingUp } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

const chatbotStats = [
  { label: "Total Queries", value: "2,847", icon: MessageSquare },
  { label: "Active Users", value: "486", icon: Users },
  { label: "Resolution Rate", value: "92%", icon: TrendingUp },
  { label: "FAQs", value: "64", icon: Bot },
];

const usageData = [
  { day: "Mon", queries: 420 }, { day: "Tue", queries: 380 }, { day: "Wed", queries: 450 },
  { day: "Thu", queries: 390 }, { day: "Fri", queries: 520 }, { day: "Sat", queries: 280 }, { day: "Sun", queries: 180 },
];

export default function AdminChatbot() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">AI Chatbot Management</h1>
          <p className="text-muted-foreground">Monitor and configure the Campus Connect AI assistant</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {chatbotStats.map((s) => (
            <Card key={s.label} className="card-hover">
              <CardContent className="p-5 flex items-center gap-4">
                <div className="h-10 w-10 rounded-lg bg-muted flex items-center justify-center">
                  <s.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">{s.label}</p>
                  <p className="text-xl font-bold">{s.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">Weekly Usage</CardTitle></CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={usageData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="day" fontSize={12} stroke="hsl(var(--muted-foreground))" />
                  <YAxis fontSize={12} stroke="hsl(var(--muted-foreground))" />
                  <Tooltip />
                  <Bar dataKey="queries" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle className="text-base">Top FAQ Categories</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {["Admissions (18 FAQs)", "Exam Schedule (12 FAQs)", "Fee Payment (10 FAQs)", "Hostel & Transport (8 FAQs)", "Placement Info (6 FAQs)"].map((faq, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border hover:bg-muted/50 transition-colors">
                  <span className="text-sm">{faq}</span>
                  <span className="text-xs text-muted-foreground">Edit</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
