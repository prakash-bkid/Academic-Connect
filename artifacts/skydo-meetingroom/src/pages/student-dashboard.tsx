import { useState } from "react";
import { useLocation } from "wouter";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { useAuth } from "@/hooks/use-auth";
import {
  Video,
  Clock,
  Calendar,
  Download,
  FileText,
  FileImage,
  File,
  Play,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Users,
} from "lucide-react";

const STUDENT_MEETINGS = [
  {
    id: "M4",
    title: "Computer Science Basics - Data Structures",
    host: "Dr. Alan Turing",
    class: "CS-101",
    subject: "Computer Science",
    date: "2026-03-12",
    time: "11:00 AM",
    duration: 60,
    status: "past" as const,
    participantCount: 120,
    hasRecording: true,
    recordingSize: "510 MB",
    files: [
      { id: "F1", name: "DS_Lecture_Slides.pdf", size: "4.1 MB", type: "pdf" },
      { id: "F2", name: "Assignment_2.docx", size: "210 KB", type: "doc" },
    ],
  },
  {
    id: "M5",
    title: "Computer Science - Algorithms Week 3",
    host: "Dr. Alan Turing",
    class: "CS-101",
    subject: "Computer Science",
    date: "2026-03-10",
    time: "10:00 AM",
    duration: 60,
    status: "past" as const,
    participantCount: 98,
    hasRecording: true,
    recordingSize: "320 MB",
    files: [
      { id: "F3", name: "Algorithms_Notes.pdf", size: "2.8 MB", type: "pdf" },
      { id: "F4", name: "Complexity_Diagram.png", size: "450 KB", type: "img" },
    ],
  },
  {
    id: "M1",
    title: "Computer Science - Live Session Now",
    host: "Dr. Alan Turing",
    class: "CS-101",
    subject: "Computer Science",
    date: "2026-03-15",
    time: "10:00 AM",
    duration: 60,
    status: "ongoing" as const,
    participantCount: 87,
    hasRecording: false,
    recordingSize: "",
    files: [],
  },
  {
    id: "M6",
    title: "Computer Science - System Design",
    host: "Dr. Alan Turing",
    class: "CS-101",
    subject: "Computer Science",
    date: "2026-03-16",
    time: "11:00 AM",
    duration: 90,
    status: "scheduled" as const,
    participantCount: 0,
    hasRecording: false,
    recordingSize: "",
    files: [],
  },
  {
    id: "M7",
    title: "Computer Science - Database Fundamentals",
    host: "Dr. Alan Turing",
    class: "CS-101",
    subject: "Computer Science",
    date: "2026-03-17",
    time: "10:00 AM",
    duration: 60,
    status: "scheduled" as const,
    participantCount: 0,
    hasRecording: false,
    recordingSize: "",
    files: [],
  },
];

const fileIcon = (type: string) => {
  if (type === "pdf") return <FileText className="w-4 h-4 text-red-500" />;
  if (type === "img") return <FileImage className="w-4 h-4 text-blue-500" />;
  if (type === "doc") return <FileText className="w-4 h-4 text-blue-700" />;
  return <File className="w-4 h-4 text-gray-500" />;
};

export default function StudentDashboard() {
  const { user } = useAuth();
  const [, setLocation] = useLocation();
  const [expandedPast, setExpandedPast] = useState<string | null>(
    STUDENT_MEETINGS[0].id,
  );

  const past = STUDENT_MEETINGS.filter((m) => m.status === "past");
  const current = STUDENT_MEETINGS.filter((m) => m.status === "ongoing");
  const upcoming = STUDENT_MEETINGS.filter((m) => m.status === "scheduled");

  const handleDownload = (name: string) => alert(`Downloading "${name}"…`);
  const handlePlayRecording = (title: string) =>
    alert(`Playing recording for "${title}"…`);

  return (
    <MainLayout>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight">
          Welcome back, {user?.name?.split(" ")[0]}!
        </h1>
        <p className="text-muted-foreground mt-1">
          Class:{" "}
          <span className="font-medium text-foreground">
            {user?.class || "CS-101"}
          </span>
          &nbsp;·&nbsp; Your meetings and learning materials
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        <div className="bg-card border rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-muted-foreground font-semibold uppercase mb-1">
            Total Sessions
          </p>
          <p className="text-3xl font-bold">{STUDENT_MEETINGS.length}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-green-700 font-semibold uppercase mb-1">
            Attended
          </p>
          <p className="text-3xl font-bold text-green-700">{past.length}</p>
        </div>
        <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-blue-700 font-semibold uppercase mb-1">
            Upcoming
          </p>
          <p className="text-3xl font-bold text-blue-700">{upcoming.length}</p>
        </div>
        <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-primary font-semibold uppercase mb-1">
            Recordings
          </p>
          <p className="text-3xl font-bold text-primary">
            {past.filter((m) => m.hasRecording).length}
          </p>
        </div>
      </div>

      {/* Live / Upcoming */}
      {(current.length > 0 || upcoming.length > 0) && (
        <section className="mb-8">
          <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
            <Video className="w-5 h-5 text-primary" /> Live & Upcoming Sessions
          </h2>
          <div className="space-y-3">
            {current.map((m) => (
              <Card
                key={m.id}
                className="border-2 border-primary/30 bg-primary/5 shadow-md"
              >
                <CardContent className="p-4 flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center shrink-0 animate-pulse">
                      <span className="w-3 h-3 rounded-full bg-red-500 block" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold truncate">{m.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {m.host} · {m.participantCount} participants
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge className="bg-red-500 text-white border-0">
                      ● LIVE
                    </Badge>
                    <Button
                      onClick={() =>
                        setLocation(`/meeting/room?id=${m.id}&role=audience`)
                      }
                    >
                      <Video className="w-4 h-4 mr-2" /> Join Now
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}

            {upcoming.map((m) => (
              <Card key={m.id} className="shadow-sm">
                <CardContent className="p-4 flex items-center justify-between gap-4 flex-wrap">
                  <div className="flex items-center gap-3 flex-1 min-w-0">
                    <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center shrink-0">
                      <Calendar className="w-5 h-5 text-blue-600" />
                    </div>
                    <div className="min-w-0">
                      <p className="font-semibold truncate">{m.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {m.host} · {m.date} at {m.time} · {m.duration} min
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <Badge
                      variant="outline"
                      className="text-blue-600 border-blue-200 bg-blue-50"
                    >
                      Scheduled
                    </Badge>
                    <Button variant="outline" disabled>
                      <Clock className="w-4 h-4 mr-2" /> Not started yet
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Past Meetings with Recordings & Files */}
      <section>
        <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-primary" /> Previous Sessions &amp;
          Recordings
        </h2>

        <div className="space-y-4">
          {past.map((meeting) => (
            <Card key={meeting.id} className="shadow-sm overflow-hidden">
              {/* Header row */}
              <button
                className="w-full text-left"
                onClick={() =>
                  setExpandedPast(
                    expandedPast === meeting.id ? null : meeting.id,
                  )
                }
              >
                <CardHeader className="pb-3 hover:bg-muted/30 transition-colors">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <CardTitle className="text-base">
                          {meeting.title}
                        </CardTitle>
                        {meeting.hasRecording && (
                          <Badge className="bg-green-100 text-green-700 border-green-200 text-[10px]">
                            ● Recording
                          </Badge>
                        )}
                        <Badge variant="secondary" className="text-[10px]">
                          Past
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-x-4 gap-y-1 mt-2 text-sm text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Video className="w-3.5 h-3.5" /> {meeting.host}
                        </span>
                        <span className="flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5" /> {meeting.date} ·{" "}
                          {meeting.time}
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3.5 h-3.5" /> {meeting.duration}{" "}
                          min
                        </span>
                        <span className="flex items-center gap-1">
                          <Users className="w-3.5 h-3.5" />{" "}
                          {meeting.participantCount}
                        </span>
                      </div>
                    </div>
                    <span className="text-muted-foreground text-lg shrink-0 mt-1">
                      {expandedPast === meeting.id ? "▲" : "▼"}
                    </span>
                  </div>
                </CardHeader>
              </button>

              {expandedPast === meeting.id && (
                <CardContent className="border-t bg-muted/10 pt-4 pb-5 space-y-5">
                  {meeting.hasRecording ? (
                    <div>
                      <p className="text-sm font-semibold mb-3 flex items-center gap-2">
                        <Video className="w-4 h-4 text-primary" /> Meeting
                        Recording
                      </p>
                      <div className="flex items-center gap-3 bg-card border rounded-xl p-4">
                        <div className="w-16 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                          <Play className="w-6 h-6 text-primary" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">
                            {meeting.title}.mp4
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {meeting.recordingSize} · MP4
                          </p>
                        </div>
                        <div className="flex gap-2 shrink-0">
                          <Button
                            size="sm"
                            variant="outline"
                            onClick={() => handlePlayRecording(meeting.title)}
                          >
                            <Play className="w-3.5 h-3.5 mr-1" /> Play
                          </Button>
                          <Button
                            size="sm"
                            onClick={() =>
                              handleDownload(`${meeting.title}.mp4`)
                            }
                          >
                            <Download className="w-3.5 h-3.5 mr-1" /> Download
                          </Button>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      Recording not available.
                    </p>
                  )}

                  {meeting.files.length > 0 && (
                    <div>
                      <p className="text-sm font-semibold mb-3">Shared Files</p>
                      <div className="space-y-2">
                        {meeting.files.map((f) => (
                          <div
                            key={f.id}
                            className="flex items-center gap-3 bg-card border rounded-lg px-4 py-3"
                          >
                            {fileIcon(f.type)}
                            <div className="flex-1 min-w-0">
                              <p className="text-sm font-medium truncate">
                                {f.name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {f.size}
                              </p>
                            </div>
                            <Button
                              size="sm"
                              variant="ghost"
                              className="text-primary"
                              onClick={() => handleDownload(f.name)}
                            >
                              <Download className="w-4 h-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-xs text-green-600 font-medium">
                    <CheckCircle2 className="w-4 h-4" /> You attended this
                    session
                  </div>
                </CardContent>
              )}
            </Card>
          ))}
        </div>
      </section>
    </MainLayout>
  );
}
