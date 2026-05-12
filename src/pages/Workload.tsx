import { DashboardLayout } from "@/components/DashboardLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { mockFaculty, mockWorkloadData } from "@/data/mockData";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Cell } from "recharts";
import { Progress } from "@/components/ui/progress";

const Workload = () => {
  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Faculty Workload</h1>
          <p className="text-sm text-muted-foreground">Monitor teaching hours and identify imbalances</p>
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">Workload Distribution</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={mockWorkloadData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis type="number" domain={[0, 25]} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <YAxis dataKey="name" type="category" width={90} tick={{ fontSize: 12 }} stroke="hsl(var(--muted-foreground))" />
                <Tooltip />
                <Bar dataKey="current" radius={[0, 4, 4, 0]} name="Current Hours">
                  {mockWorkloadData.map((entry, i) => (
                    <Cell key={i} fill={entry.current > entry.max ? "hsl(var(--destructive))" : entry.current < 15 ? "hsl(var(--warning))" : "hsl(var(--chart-1))"} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <div className="grid gap-4">
          {mockFaculty.map((f) => (
            <Card key={f.id} className="card-hover">
              <CardContent className="p-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="space-y-1 flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-semibold text-sm">{f.name}</h3>
                      <Badge variant={f.status === "overloaded" ? "destructive" : f.status === "underloaded" ? "secondary" : "default"} className="text-xs">
                        {f.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground">{f.subject}</p>
                  </div>
                  <div className="w-full sm:w-48 space-y-1">
                    <div className="flex justify-between text-xs">
                      <span className="text-muted-foreground">{f.hours}/{f.maxHours} hrs</span>
                      <span className="font-medium">{Math.round((f.hours / f.maxHours) * 100)}%</span>
                    </div>
                    <Progress value={(f.hours / f.maxHours) * 100} className="h-2" />
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Workload;
