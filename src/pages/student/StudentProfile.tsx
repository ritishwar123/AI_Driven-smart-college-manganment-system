import { useState } from "react";
import { StudentLayout } from "@/components/StudentLayout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { currentStudent } from "@/data/studentMockData";
import { useToast } from "@/hooks/use-toast";
import { User, Mail, Phone, GraduationCap, Save } from "lucide-react";

export default function StudentProfile() {
  const [profile, setProfile] = useState(currentStudent);
  const { toast } = useToast();

  const handleSave = () => toast({ title: "Profile Updated", description: "Your changes have been saved" });

  return (
    <StudentLayout>
      <div className="space-y-6 max-w-2xl">
        <div>
          <h1 className="text-2xl font-bold text-foreground">My Profile</h1>
          <p className="text-sm text-muted-foreground mt-1">View and edit your profile information</p>
        </div>

        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="h-16 w-16 rounded-full bg-primary flex items-center justify-center">
                <span className="text-xl font-bold text-primary-foreground">{profile.initials}</span>
              </div>
              <div>
                <CardTitle>{profile.name}</CardTitle>
                <p className="text-sm text-muted-foreground">{profile.rollNo} • {profile.section} Section</p>
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><User className="h-3.5 w-3.5" /> Name</Label>
                <Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Mail className="h-3.5 w-3.5" /> Email</Label>
                <Input value={profile.email} disabled className="bg-muted" />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><Phone className="h-3.5 w-3.5" /> Phone</Label>
                <Input value={profile.phone} onChange={(e) => setProfile({ ...profile, phone: e.target.value })} />
              </div>
              <div className="space-y-2">
                <Label className="flex items-center gap-2"><GraduationCap className="h-3.5 w-3.5" /> Department</Label>
                <Input value={profile.department} disabled className="bg-muted" />
              </div>
              <div className="space-y-2">
                <Label>Semester</Label>
                <Input value={profile.semester} disabled className="bg-muted" />
              </div>
              <div className="space-y-2">
                <Label>Batch</Label>
                <Input value={profile.batch} disabled className="bg-muted" />
              </div>
            </div>
            <Button onClick={handleSave} className="gap-2"><Save className="h-4 w-4" /> Save Changes</Button>
          </CardContent>
        </Card>
      </div>
    </StudentLayout>
  );
}
