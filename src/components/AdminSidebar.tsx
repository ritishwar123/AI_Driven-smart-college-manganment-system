import {
  LayoutDashboard, Users, Building2, Calendar, FileText, Megaphone,
  MessageSquare, Bot, BarChart3, Shield, ScrollText, Bell, FolderOpen,
  Database, Settings, LogOut,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent,
  SidebarGroupLabel, SidebarMenu, SidebarMenuButton, SidebarMenuItem,
  SidebarHeader, SidebarFooter, useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";

const mainItems = [
  { title: "Dashboard", url: "/admin", icon: LayoutDashboard },
  { title: "User Management", url: "/admin/users", icon: Users },
  { title: "Departments", url: "/admin/departments", icon: Building2 },
  { title: "Timetable", url: "/admin/timetable", icon: Calendar },
  { title: "Leave Control", url: "/admin/leave", icon: FileText },
];

const featureItems = [
  { title: "Events & Notices", url: "/admin/events", icon: Megaphone },
  { title: "Feedback", url: "/admin/feedback", icon: MessageSquare },
  { title: "AI Chatbot", url: "/admin/chatbot", icon: Bot },
  { title: "Reports", url: "/admin/reports", icon: BarChart3 },
];

const systemItems = [
  { title: "RBAC", url: "/admin/rbac", icon: Shield },
  { title: "System Logs", url: "/admin/logs", icon: ScrollText },
  { title: "Notifications", url: "/admin/notifications", icon: Bell },
  { title: "Content", url: "/admin/content", icon: FolderOpen },
  { title: "Backup", url: "/admin/backup", icon: Database },
  { title: "Settings", url: "/admin/settings", icon: Settings },
];

export function AdminSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate("/login"); };

  const renderGroup = (label: string, items: typeof mainItems) => (
    <SidebarGroup>
      <SidebarGroupLabel className="text-sidebar-foreground/50">{label}</SidebarGroupLabel>
      <SidebarGroupContent>
        <SidebarMenu>
          {items.map((item) => (
            <SidebarMenuItem key={item.title}>
              <SidebarMenuButton asChild>
                <NavLink to={item.url} end={item.url === "/admin"} activeClassName="bg-sidebar-accent text-sidebar-accent-foreground font-medium">
                  <item.icon className="h-4 w-4" />
                  {!collapsed && <span>{item.title}</span>}
                </NavLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarGroupContent>
    </SidebarGroup>
  );

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-sidebar-accent">
            <Shield className="h-5 w-5 text-sidebar-accent-foreground" />
          </div>
          {!collapsed && (
            <div className="flex flex-col">
              <span className="text-sm font-bold text-sidebar-primary">Campus Connect</span>
              <span className="text-xs text-sidebar-foreground/60">MLRIT · Admin</span>
            </div>
          )}
        </div>
      </SidebarHeader>
      <SidebarContent>
        {renderGroup("Main", mainItems)}
        {renderGroup("Features", featureItems)}
        {renderGroup("System", systemItems)}
      </SidebarContent>
      <SidebarFooter className="p-3">
        <Button variant="outline" size="sm" className="w-full gap-2 text-xs" onClick={handleLogout}>
          <LogOut className="h-3.5 w-3.5" />
          {!collapsed && "Logout"}
        </Button>
      </SidebarFooter>
    </Sidebar>
  );
}
