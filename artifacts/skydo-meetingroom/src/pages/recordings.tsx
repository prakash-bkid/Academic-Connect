import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/use-auth";
import {
  Play, Download, FileText, FileImage, File, Search,
  Clock, Users, Calendar, Video, Paperclip, ChevronDown, ChevronUp
} from "lucide-react";

interface PastMeeting {
  id: string;
  title: string;
  hostName: string;
  date: string;
  duration: number;
  participantCount: number;
  subject: string;
  class: string;
  hasRecording: boolean;
  recordingSize: string;
  files: { id: string; name: string; size: string; type: 'pdf' | 'doc' | 'img' | 'other' }[];
}

const PAST_MEETINGS: PastMeeting[] = [
  {
    id: 'PM1',
    title: 'Advanced Mathematics - Calculus (Chapter 4)',
    hostName: 'Dr. Sarah Johnson',
    date: '2026-03-12',
    duration: 60,
    participantCount: 45,
    subject: 'Mathematics',
    class: 'MAT-301',
    hasRecording: true,
    recordingSize: '320 MB',
    files: [
      { id: 'F1', name: 'Calculus_Chapter4_Notes.pdf', size: '2.4 MB', type: 'pdf' },
      { id: 'F2', name: 'Practice_Problems_Set4.pdf', size: '890 KB', type: 'pdf' },
      { id: 'F3', name: 'Differentiation_Diagram.png', size: '340 KB', type: 'img' },
    ]
  },
  {
    id: 'PM2',
    title: 'Computer Science Basics - Data Structures',
    hostName: 'Dr. Alan Turing',
    date: '2026-03-11',
    duration: 90,
    participantCount: 120,
    subject: 'Computer Science',
    class: 'CS-101',
    hasRecording: true,
    recordingSize: '510 MB',
    files: [
      { id: 'F4', name: 'DS_Lecture_Slides.pdf', size: '4.1 MB', type: 'pdf' },
      { id: 'F5', name: 'Assignment_2.docx', size: '210 KB', type: 'doc' },
    ]
  },
  {
    id: 'PM3',
    title: 'Physics 101 - Newton\'s Laws',
    hostName: 'Prof. Robert Smith',
    date: '2026-03-10',
    duration: 45,
    participantCount: 38,
    subject: 'Physics',
    class: 'PHY-101',
    hasRecording: false,
    recordingSize: '',
    files: [
      { id: 'F6', name: 'Newton_Laws_Summary.pdf', size: '1.2 MB', type: 'pdf' },
    ]
  },
  {
    id: 'PM4',
    title: 'English Literature - Shakespeare Sonnets',
    hostName: 'Dr. Emily Chen',
    date: '2026-03-08',
    duration: 60,
    participantCount: 29,
    subject: 'English',
    class: 'ENG-201',
    hasRecording: true,
    recordingSize: '290 MB',
    files: [
      { id: 'F7', name: 'Shakespeare_Sonnets_Guide.pdf', size: '3.8 MB', type: 'pdf' },
      { id: 'F8', name: 'Essay_Rubric.pdf', size: '450 KB', type: 'pdf' },
      { id: 'F9', name: 'Sonnet_18_Analysis.docx', size: '160 KB', type: 'doc' },
    ]
  },
];

const fileIcon = (type: string) => {
  if (type === 'pdf') return <FileText className="w-4 h-4 text-red-500" />;
  if (type === 'img') return <FileImage className="w-4 h-4 text-blue-500" />;
  if (type === 'doc') return <FileText className="w-4 h-4 text-blue-700" />;
  return <File className="w-4 h-4 text-gray-500" />;
};

export default function Recordings() {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string | null>('PM1');

  const filtered = PAST_MEETINGS.filter(m =>
    m.title.toLowerCase().includes(search.toLowerCase()) ||
    m.hostName.toLowerCase().includes(search.toLowerCase()) ||
    m.subject.toLowerCase().includes(search.toLowerCase())
  );

  // Students only see their class meetings; staff/admin see all
  const visible = user?.role === 'student'
    ? filtered.filter(m => m.class === (user.class || 'CS-101'))
    : filtered;

  const handleDownload = (filename: string) => {
    // Simulate download — in a real app this would fetch a signed URL
    alert(`Downloading "${filename}"…\n(In production this triggers a real file download)`);
  };

  const handlePlayRecording = (meeting: PastMeeting) => {
    alert(`Playing recording for "${meeting.title}"…\n(In production this opens the video player)`);
  };

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Recordings & Files</h1>
        <p className="text-muted-foreground mt-1">
          {user?.role === 'student'
            ? 'Download recordings and class materials from your sessions'
            : 'All past meeting recordings and shared files'}
        </p>
      </div>

      {/* Search */}
      <div className="relative mb-6 max-w-md">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input
          placeholder="Search by title, subject, or host…"
          className="pl-9"
          value={search}
          onChange={e => setSearch(e.target.value)}
        />
      </div>

      {visible.length === 0 && (
        <div className="text-center py-20 text-muted-foreground">
          <Video className="w-10 h-10 mx-auto mb-3 opacity-30" />
          <p>No recordings found</p>
        </div>
      )}

      <div className="space-y-4">
        {visible.map(meeting => (
          <Card key={meeting.id} className="shadow-sm overflow-hidden">
            {/* Header row */}
            <button
              className="w-full text-left"
              onClick={() => setExpanded(expanded === meeting.id ? null : meeting.id)}
            >
              <CardHeader className="pb-3 hover:bg-muted/30 transition-colors">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <CardTitle className="text-base">{meeting.title}</CardTitle>
                      {meeting.hasRecording && (
                        <Badge className="bg-green-100 text-green-700 border-green-200 text-[10px] font-semibold">
                          ● Recording
                        </Badge>
                      )}
                    </div>
                    <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Video className="w-3.5 h-3.5" /> {meeting.hostName}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3.5 h-3.5" /> {new Date(meeting.date).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {meeting.duration} min
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> {meeting.participantCount} participants
                      </span>
                      <span className="flex items-center gap-1">
                        <Paperclip className="w-3.5 h-3.5" /> {meeting.files.length} file{meeting.files.length !== 1 ? 's' : ''}
                      </span>
                    </div>
                  </div>
                  {expanded === meeting.id
                    ? <ChevronUp className="w-5 h-5 text-muted-foreground shrink-0 mt-1" />
                    : <ChevronDown className="w-5 h-5 text-muted-foreground shrink-0 mt-1" />
                  }
                </div>
              </CardHeader>
            </button>

            {/* Expanded content */}
            {expanded === meeting.id && (
              <CardContent className="border-t bg-muted/10 pt-4 pb-5 space-y-5">
                {/* Recording section */}
                {meeting.hasRecording ? (
                  <div>
                    <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                      <Video className="w-4 h-4 text-primary" /> Meeting Recording
                    </p>
                    <div className="flex items-center gap-3 bg-card border rounded-xl p-4">
                      <div className="w-16 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                        <Play className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{meeting.title}.mp4</p>
                        <p className="text-xs text-muted-foreground">{meeting.recordingSize} • MP4</p>
                      </div>
                      <div className="flex gap-2 shrink-0">
                        <Button size="sm" variant="outline" onClick={() => handlePlayRecording(meeting)}>
                          <Play className="w-3.5 h-3.5 mr-1" /> Play
                        </Button>
                        <Button size="sm" onClick={() => handleDownload(`${meeting.title}.mp4`)}>
                          <Download className="w-3.5 h-3.5 mr-1" /> Download
                        </Button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="text-sm text-muted-foreground flex items-center gap-2 py-2">
                    <Video className="w-4 h-4 opacity-40" />
                    Recording not available for this session
                  </div>
                )}

                {/* Files section */}
                {meeting.files.length > 0 && (
                  <div>
                    <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                      <Paperclip className="w-4 h-4 text-primary" /> Shared Files
                    </p>
                    <div className="space-y-2">
                      {meeting.files.map(file => (
                        <div key={file.id} className="flex items-center gap-3 bg-card border rounded-lg px-4 py-3">
                          <div className="shrink-0">{fileIcon(file.type)}</div>
                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-medium truncate">{file.name}</p>
                            <p className="text-xs text-muted-foreground">{file.size}</p>
                          </div>
                          <Button
                            size="sm"
                            variant="ghost"
                            className="shrink-0 text-primary hover:text-primary"
                            onClick={() => handleDownload(file.name)}
                          >
                            <Download className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            )}
          </Card>
        ))}
      </div>
    </MainLayout>
  );
}
