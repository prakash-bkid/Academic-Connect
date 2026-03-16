import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

import Login from "./pages/login";
import Dashboard from "./pages/dashboard";
import QuickAccess from "./pages/quick-access";
import MeetingRoom from "./pages/meeting-room";
import Settings from "./pages/settings";
import AttendanceReport from "./pages/attendance-report";
import MeetingReport from "./pages/meeting-report";
import LiveMeetings from "./pages/live-meetings";
import Recordings from "./pages/recordings";
import StudentDashboard from "./pages/student-dashboard";
import StaffManageStudents from "./pages/staff-manage-students";

const queryClient = new QueryClient();

function Router() {
  return (
    <Switch>
      <Route path="/" component={() => <Redirect to="/login" />} />
      <Route path="/login" component={Login} />
      <Route path="/dashboard" component={Dashboard} />
      <Route path="/quick-access" component={QuickAccess} />
      <Route path="/meeting/room" component={MeetingRoom} />
      <Route path="/settings" component={Settings} />
      <Route path="/reports/attendance" component={AttendanceReport} />
      <Route path="/reports/meetings" component={MeetingReport} />
      <Route path="/meetings/live" component={LiveMeetings} />
      <Route path="/recordings" component={Recordings} />
      <Route path="/student-dashboard" component={StudentDashboard} />
      <Route path="/staff/students" component={StaffManageStudents} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
