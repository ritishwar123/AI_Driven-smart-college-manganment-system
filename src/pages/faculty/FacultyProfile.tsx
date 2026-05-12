import { FacultyLayout } from "@/components/FacultyLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { User, Mail, Phone, Building, Calendar, BookOpen } from "lucide-react";
import { currentFaculty } from "@/data/facultyMockData";
import { toast } from "sonner";

const FacultyProfile = () => {
  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success("Profile updated successfully!");
  };

  return (
    <FacultyLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Profile</h1>
          <p className="text-muted-foreground text-sm">Manage your personal information</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">{currentFaculty.initials}</span>
              </div>
              <div>
                <CardTitle>{currentFaculty.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{currentFaculty.designation}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-1"><User className="h-3.5 w-3.5" /> Full Name</label>
                  <Input defaultValue={currentFaculty.name} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> Email</label>
                  <Input type="email" defaultValue={currentFaculty.email} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> Phone</label>
                  <Input defaultValue={currentFaculty.phone} />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-1"><Building className="h-3.5 w-3.5" /> Department</label>
                  <Input defaultValue={currentFaculty.department} disabled />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-1"><BookOpen className="h-3.5 w-3.5" /> Designation</label>
                  <Input defaultValue={currentFaculty.designation} disabled />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> Joined</label>
                  <Input defaultValue={currentFaculty.joinDate} disabled />
                </div>
              </div>
              <div className="flex gap-2">
                <Button type="submit">Save Changes</Button>
                <Button type="button" variant="outline">Change Password</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </FacultyLayout>
  );
};

export default FacultyProfile;
