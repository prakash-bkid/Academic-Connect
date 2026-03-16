import { Link, useLocation } from "wouter";
import { 
  LayoutDashboard, 
  Zap, 
  Video, 
  FileBox, 
  Settings, 
  Users, 
  BarChart,
  LogOut,
  UserPlus,
  GraduationCap,
  ClipboardList
} from "lucide-react";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { useAuth } from "@/hooks/use-auth";

export function AppSidebar() {
  const [location] = useLocation();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    window.location.href = '/login';
  };

  // Define visibility based on role
  const isAdmin = user?.role === 'admin' || user?.role === 'super_admin';
  const isStaff = user?.role === 'staff' || isAdmin;
  const isStudent = user?.role === 'student';

  const isStaffOnly = user?.role === 'staff';

  const menuItems = [
    // Admin / Super Admin
    { title: "Dashboard",          url: "/dashboard",          icon: LayoutDashboard, show: isAdmin },
    { title: "Live Meetings",      url: "/meetings/live",      icon: Video,           show: isAdmin },
    { title: "Attendance Report",  url: "/reports/attendance", icon: Users,           show: isAdmin },
    { title: "Meeting Report",     url: "/reports/meetings",   icon: BarChart,        show: isAdmin },
    { title: "Settings",           url: "/settings",           icon: Settings,        show: isAdmin },
    // Staff
    { title: "Quick Access",       url: "/quick-access",       icon: Zap,             show: isStaff },
    { title: "Live Meetings",      url: "/meetings/live",      icon: Video,           show: isStaffOnly },
    { title: "Recordings & Files", url: "/recordings",         icon: FileBox,         show: isStaffOnly },
    { title: "Manage Students",    url: "/staff/students",     icon: UserPlus,        show: isStaffOnly },
    // Student
    { title: "Dashboard",          url: "/student-dashboard",  icon: GraduationCap,   show: isStudent },
    { title: "Attendance",         url: "/reports/attendance", icon: ClipboardList,   show: isStudent },
    { title: "Recordings & Files", url: "/recordings",         icon: FileBox,         show: isStudent },
  ].filter((item, idx, arr) =>
    item.show && arr.findIndex(x => x.url === item.url && x.show) === idx
  );

  return (
    <Sidebar className="border-r shadow-sm">
      <SidebarContent>
        <div className="p-4 py-6">
          <div className="flex items-center gap-2 px-2">
            <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
              <Video className="w-5 h-5" />
            </div>
            <span className="font-serif font-bold text-xl tracking-tight text-primary">Skydo</span>
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold tracking-wider uppercase text-muted-foreground">Menu</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    asChild 
                    isActive={location === item.url}
                    className={`hover-elevate my-1 ${location === item.url ? 'bg-primary/10 text-primary font-medium' : ''}`}
                  >
                    <Link href={item.url}>
                      <item.icon className="w-4 h-4" />
                      <span>{item.title}</span>
                    </Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4 border-t">
        <div className="flex items-center gap-3 mb-4 px-2">
          <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center text-primary font-bold text-sm">
            {user?.name?.charAt(0) || 'U'}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-medium leading-none">{user?.name}</span>
            <span className="text-xs text-muted-foreground capitalize">{user?.role?.replace('_', ' ')}</span>
          </div>
        </div>
        <SidebarMenuButton onClick={handleLogout} className="text-destructive hover:text-destructive hover:bg-destructive/10">
          <LogOut className="w-4 h-4" />
          <span>Log out</span>
        </SidebarMenuButton>
      </SidebarFooter>
    </Sidebar>
  );
}
