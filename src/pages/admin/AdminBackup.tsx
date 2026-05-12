import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Database, HardDrive, Clock, CheckCircle } from "lucide-react";

const backups = [
  { date: "2026-04-08 02:00 AM", size: "2.4 GB", status: "success" },
  { date: "2026-04-07 02:00 AM", size: "2.3 GB", status: "success" },
  { date: "2026-04-06 02:00 AM", size: "2.3 GB", status: "success" },
  { date: "2026-04-05 02:00 AM", size: "2.2 GB", status: "success" },
];

export default function AdminBackup() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold">Backup & Data Management</h1>
          <p className="text-muted-foreground">Manage system backups and data recovery</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <HardDrive className="h-8 w-8 text-primary" />
              <div>
                <p className="text-sm text-muted-foreground">Total Storage Used</p>
                <p className="text-xl font-bold">18.4 GB / 50 GB</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <Clock className="h-8 w-8 text-amber-500" />
              <div>
                <p className="text-sm text-muted-foreground">Last Backup</p>
                <p className="text-xl font-bold">Today 2:00 AM</p>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="p-5 flex items-center gap-4">
              <CheckCircle className="h-8 w-8 text-emerald-500" />
              <div>
                <p className="text-sm text-muted-foreground">Backup Status</p>
                <p className="text-xl font-bold">Healthy</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-base flex items-center gap-2"><Database className="h-4 w-4" /> Backup History</CardTitle>
            <Button size="sm">Create Backup Now</Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {backups.map((b, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <CheckCircle className="h-4 w-4 text-emerald-500" />
                    <div>
                      <p className="text-sm font-medium">{b.date}</p>
                      <p className="text-xs text-muted-foreground">Size: {b.size}</p>
                    </div>
                  </div>
                  <Button variant="outline" size="sm">Restore</Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </AdminLayout>
  );
}
