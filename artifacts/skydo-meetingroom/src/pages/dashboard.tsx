import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MOCK_MEETINGS, MOCK_TREND_DATA } from "@/lib/mock-data";
import { Users, Calendar as CalendarIcon, CheckCircle, AlertCircle, ArrowRight, Video, Play } from "lucide-react";
import { Link, useLocation } from "wouter";
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

export default function Dashboard() {
  const [, setLocation] = useLocation();
  const activeMeetings = MOCK_MEETINGS.filter(m => m.status === 'ongoing');
  const unapproved = MOCK_MEETINGS.filter(m => m.approvalStatus === 'unapproved');

  const handleJoin = (id: string, isOngoing: boolean) => {
    setLocation(`/meeting/room?role=presenter&id=${id}`);
  };

  return (
    <MainLayout>
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Dashboard</h1>
          <p className="text-muted-foreground mt-1">Overview of all platform activities</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" onClick={() => setLocation('/quick-access')}>Schedule Meeting</Button>
          <Button className="hover-elevate" onClick={() => setLocation('/quick-access')}>
            <Video className="w-4 h-4 mr-2" /> Start Meeting
          </Button>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">{activeMeetings.length}</div>
            <p className="text-xs text-muted-foreground mt-1">
              {activeMeetings.reduce((acc, m) => acc + m.participantCount, 0)} total participants
            </p>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Scheduled Today</CardTitle>
            <CalendarIcon className="h-4 w-4 text-blue-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">12</div>
            <p className="text-xs text-muted-foreground mt-1">4 remaining</p>
          </CardContent>
        </Card>

        <Card className="shadow-sm hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Approved</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-500" />
          </CardHeader>
          <CardContent>
            <div className="text-3xl font-bold">145</div>
            <p className="text-xs text-muted-foreground mt-1">This month</p>
          </CardContent>
        </Card>

        <Link href="/reports/meetings" className="block outline-none ring-primary focus:ring-2 rounded-xl">
          <Card className="shadow-sm hover:shadow-md transition-shadow border-amber-200 bg-amber-50/30 dark:bg-amber-950/10 cursor-pointer h-full hover-elevate">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-amber-800 dark:text-amber-500">Requires Approval</CardTitle>
              <AlertCircle className="h-4 w-4 text-amber-500" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold text-amber-700 dark:text-amber-400">{unapproved.length}</div>
              <div className="flex items-center text-xs text-amber-600 dark:text-amber-500 mt-1 font-medium">
                Review now <ArrowRight className="w-3 h-3 ml-1" />
              </div>
            </CardContent>
          </Card>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Chart */}
        <Card className="lg:col-span-2 shadow-sm">
          <CardHeader>
            <CardTitle>Meeting Trends</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={MOCK_TREND_DATA} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
                  <defs>
                    <linearGradient id="colorMeetings" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
                  <YAxis axisLine={false} tickLine={false} tick={{fill: 'hsl(var(--muted-foreground))', fontSize: 12}} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                  />
                  <Area type="monotone" dataKey="meetings" stroke="hsl(var(--primary))" strokeWidth={3} fillOpacity={1} fill="url(#colorMeetings)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Recent Meetings Table */}
        <Card className="shadow-sm overflow-hidden flex flex-col">
          <CardHeader className="bg-muted/30 border-b pb-4">
            <CardTitle className="text-lg">Recent & Upcoming</CardTitle>
          </CardHeader>
          <div className="flex-1 overflow-auto p-0">
            {MOCK_MEETINGS.slice(0, 5).map((meeting, i) => (
              <div key={meeting.id} className={`p-4 flex items-start justify-between gap-3 ${i !== 0 ? 'border-t' : ''} hover:bg-muted/50 transition-colors`}>
                <div className="min-w-0 flex-1">
                  <h4 className="font-semibold text-sm line-clamp-1">{meeting.title}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{meeting.hostName}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">
                    {new Date(meeting.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} • {meeting.duration} min
                  </p>
                </div>
                <div className="flex flex-col items-end gap-2 shrink-0">
                  <Badge variant={meeting.status === 'ongoing' ? 'default' : 'secondary'} className="text-[10px]">
                    {meeting.status}
                  </Badge>
                  {meeting.approvalStatus === 'unapproved' && (
                    <Badge variant="outline" className="text-[10px] text-amber-600 border-amber-200 bg-amber-50">
                      Unapproved
                    </Badge>
                  )}
                  {meeting.status === 'ongoing' && (
                    <Button size="sm" className="h-6 text-xs px-2" onClick={() => handleJoin(meeting.id, true)}>
                      <Video className="w-3 h-3 mr-1" /> Join
                    </Button>
                  )}
                  {meeting.status === 'scheduled' && meeting.approvalStatus === 'approved' && (
                    <Button size="sm" variant="outline" className="h-6 text-xs px-2" onClick={() => handleJoin(meeting.id, false)}>
                      <Play className="w-3 h-3 mr-1" /> Start
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </MainLayout>
  );
}
