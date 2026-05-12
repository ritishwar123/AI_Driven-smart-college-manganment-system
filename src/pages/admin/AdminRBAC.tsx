import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Shield, Check, X } from "lucide-react";

const roles = ["Admin", "HOD", "Faculty", "Student"];
const modules = ["Dashboard", "User Mgmt", "Departments", "Timetable", "Leave", "Events", "Feedback", "Reports", "Settings", "System Logs"];

const permissions: Record<string, Record<string, boolean>> = {
  Admin: Object.fromEntries(modules.map((m) => [m, true])),
  HOD: { Dashboard: true, "User Mgmt": false, Departments: true, Timetable: true, Leave: true, Events: true, Feedback: true, Reports: true, Settings: false, "System Logs": false },
  Faculty: { Dashboard: true, "User Mgmt": false, Departments: false, Timetable: true, Leave: true, Events: true, Feedback: false, Reports: false, Settings: false, "System Logs": false },
  Student: { Dashboard: true, "User Mgmt": false, Departments: false, Timetable: true, Leave: false, Events: true, Feedback: true, Reports: false, Settings: false, "System Logs": false },
};

export default function AdminRBAC() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Role-Based Access Control</h1>
          <p className="text-muted-foreground">Define and manage permissions for each role at MLRIT</p>
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Shield className="h-4 w-4" /> Permission Matrix</CardTitle></CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-2 font-medium">Module</th>
                  {roles.map((r) => <th key={r} className="text-center py-3 px-2 font-medium">{r}</th>)}
                </tr>
              </thead>
              <tbody>
                {modules.map((m) => (
                  <tr key={m} className="border-b hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-2">{m}</td>
                    {roles.map((r) => (
                      <td key={r} className="text-center py-3 px-2">
                        {permissions[r][m] ? <Check className="h-4 w-4 text-emerald-500 mx-auto" /> : <X className="h-4 w-4 text-red-400 mx-auto" />}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
