import { AdminLayout } from "@/components/AdminLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { adminDepartments } from "@/data/adminMockData";
import { Plus, Users, GraduationCap } from "lucide-react";

export default function AdminDepartments() {
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold">Department Management</h1>
            <p className="text-muted-foreground">Manage MLRIT departments and assign HODs</p>
          </div>
          <Button size="sm"><Plus className="h-4 w-4 mr-1" /> Add Department</Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {adminDepartments.map((d) => (
            <Card key={d.id} className="card-hover">
              <CardContent className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <Badge variant="secondary" className="text-xs">{d.code}</Badge>
                  <Badge variant="default" className="text-xs">{d.status}</Badge>
                </div>
                <h3 className="font-semibold text-sm mb-1 line-clamp-1">{d.name}</h3>
                <p className="text-xs text-muted-foreground mb-3">HOD: {d.hod}</p>
                <div className="flex gap-4 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {d.faculty} Faculty</span>
                  <span className="flex items-center gap-1"><GraduationCap className="h-3 w-3" /> {d.students} Students</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card>
          <CardHeader><CardTitle className="text-base">All Departments</CardTitle></CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Department</TableHead>
                  <TableHead>Code</TableHead>
                  <TableHead>HOD</TableHead>
                  <TableHead>Faculty</TableHead>
                  <TableHead>Students</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {adminDepartments.map((d) => (
                  <TableRow key={d.id}>
                    <TableCell className="font-medium">{d.name}</TableCell>
                    <TableCell>{d.code}</TableCell>
                    <TableCell>{d.hod}</TableCell>
                    <TableCell>{d.faculty}</TableCell>
                    <TableCell>{d.students}</TableCell>
                    <TableCell><Badge variant="default">{d.status}</Badge></TableCell>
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
