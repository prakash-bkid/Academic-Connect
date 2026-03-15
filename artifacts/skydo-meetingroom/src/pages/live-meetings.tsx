import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { MOCK_MEETINGS, Meeting } from "@/lib/mock-data";
import { Video, Users, Clock, Search, Radio, Calendar } from "lucide-react";
import { useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";

const ALL_MEETINGS: Meeting[] = [
  ...MOCK_MEETINGS,
  {
    id: 'M5',
    title: 'Chemistry Lab - Organic Reactions',
    hostName: 'Dr. Meena Iyer',
    startTime: new Date().toISOString(),
    duration: 75,
    status: 'ongoing',
    approvalStatus: 'approved',
    participantCount: 31,
    subject: 'Chemistry',
    class: 'CHE-201'
  },
  {
    id: 'M6',
    title: 'History of India - Mughal Period',
    hostName: 'Prof. Suresh Menon',
    startTime: new Date().toISOString(),
    duration: 50,
    status: 'ongoing',
    approvalStatus: 'approved',
    participantCount: 58,
    subject: 'History',
    class: 'HIS-101'
  },
];

const statusColors: Record<string, string> = {
  ongoing: 'bg-green-100 text-green-700 border-green-200',
  scheduled: 'bg-blue-100 text-blue-700 border-blue-200',
  past: 'bg-gray-100 text-gray-600 border-gray-200',
  unapproved: 'bg-amber-100 text-amber-700 border-amber-200',
};

export default function LiveMeetings() {
  const [, setLocation] = useLocation();
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<'all' | 'ongoing' | 'scheduled'>('all');

  const isAdmin = user?.role === 'admin' || user?.role === 'super_admin';

  const filtered = ALL_MEETINGS.filter(m => {
    const matchSearch = m.title.toLowerCase().includes(search.toLowerCase()) ||
      m.hostName.toLowerCase().includes(search.toLowerCase()) ||
      m.class.toLowerCase().includes(search.toLowerCase());
    const matchFilter = filter === 'all' || m.status === filter;
    return matchSearch && matchFilter;
  });

  const ongoingCount = ALL_MEETINGS.filter(m => m.status === 'ongoing').length;
  const totalParticipants = ALL_MEETINGS.filter(m => m.status === 'ongoing')
    .reduce((sum, m) => sum + m.participantCount, 0);

  const handleJoin = (meeting: Meeting) => {
    setLocation(`/meeting/room?role=presenter&id=${meeting.id}`);
  };

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Live Meetings</h1>
        <p className="text-muted-foreground mt-1">Monitor and join any active or scheduled session</p>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        <Card className="shadow-sm">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
              <Radio className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{ongoingCount}</p>
              <p className="text-sm text-muted-foreground">Active Sessions</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
              <Users className="w-5 h-5 text-primary" />
            </div>
            <div>
              <p className="text-2xl font-bold">{totalParticipants}</p>
              <p className="text-sm text-muted-foreground">Participants Online</p>
            </div>
          </CardContent>
        </Card>
        <Card className="shadow-sm">
          <CardContent className="p-5 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
              <Calendar className="w-5 h-5 text-blue-600" />
            </div>
            <div>
              <p className="text-2xl font-bold">{ALL_MEETINGS.filter(m => m.status === 'scheduled').length}</p>
              <p className="text-sm text-muted-foreground">Upcoming Today</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filter + Search */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by title, host, or class..."
            className="pl-9"
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {(['all', 'ongoing', 'scheduled'] as const).map(f => (
            <Button
              key={f}
              size="sm"
              variant={filter === f ? 'default' : 'outline'}
              onClick={() => setFilter(f)}
              className="capitalize"
            >
              {f === 'ongoing' && <span className="w-2 h-2 rounded-full bg-green-400 mr-2 animate-pulse" />}
              {f}
            </Button>
          ))}
        </div>
      </div>

      {/* Meetings grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 text-muted-foreground">
          <Video className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>No meetings match your search</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {filtered.map(meeting => (
            <Card key={meeting.id} className="shadow-sm hover:shadow-md transition-shadow border">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between gap-2">
                  <CardTitle className="text-base leading-snug line-clamp-2">{meeting.title}</CardTitle>
                  <span className={`text-[10px] font-semibold px-2 py-1 rounded-full border shrink-0 ${statusColors[meeting.status]}`}>
                    {meeting.status === 'ongoing' ? '● LIVE' : meeting.status.toUpperCase()}
                  </span>
                </div>
              </CardHeader>
              <CardContent className="pt-0 space-y-3">
                <div className="space-y-1.5 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Video className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{meeting.hostName}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 shrink-0" />
                    <span>{meeting.participantCount} participants • {meeting.class}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="w-3.5 h-3.5 shrink-0" />
                    <span>
                      {new Date(meeting.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      {' '}({meeting.duration} min)
                    </span>
                  </div>
                </div>

                {meeting.approvalStatus !== 'approved' && (
                  <Badge variant="outline" className="text-amber-600 border-amber-200 bg-amber-50 text-[10px]">
                    Pending Approval
                  </Badge>
                )}

                <div className="pt-1 flex gap-2">
                  {meeting.status === 'ongoing' && (
                    <Button
                      size="sm"
                      className="flex-1 hover-elevate"
                      onClick={() => handleJoin(meeting)}
                    >
                      <Video className="w-4 h-4 mr-2" /> Join Session
                    </Button>
                  )}
                  {meeting.status === 'scheduled' && meeting.approvalStatus === 'approved' && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1"
                      onClick={() => handleJoin(meeting)}
                    >
                      Start Session
                    </Button>
                  )}
                  {meeting.status === 'scheduled' && meeting.approvalStatus === 'unapproved' && isAdmin && (
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 text-green-700 border-green-200 hover:bg-green-50"
                    >
                      Approve & Start
                    </Button>
                  )}
                  {meeting.status === 'past' && (
                    <Button size="sm" variant="ghost" className="flex-1">
                      View Recording
                    </Button>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </MainLayout>
  );
}
