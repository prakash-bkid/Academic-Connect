import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { MOCK_MEETINGS } from "@/lib/mock-data";
import { PlusCircle, CalendarPlus, Video, Play, Copy, Check } from "lucide-react";
import { useLocation } from "wouter";

export default function QuickAccess() {
  const [, setLocation] = useLocation();
  const [preCreateOpen, setPreCreateOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);

  const handlePreCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setGeneratedLink("https://skydo.edu/join/m-8x29a-kj9");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleJoin = (id: string) => {
    setLocation(`/meeting/room?role=presenter&id=${id}`);
  };

  return (
    <MainLayout>
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Quick Access</h1>
        <p className="text-muted-foreground mt-1">Start or schedule academic sessions</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <Card className="border-2 hover:border-primary/50 transition-colors shadow-sm cursor-pointer group" onClick={() => setPreCreateOpen(true)}>
          <CardContent className="p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <PlusCircle className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Pre-create Meeting</h2>
            <p className="text-muted-foreground">Generate a secure link instantly for impromptu sessions or office hours.</p>
          </CardContent>
        </Card>

        <Card className="border-2 hover:border-primary/50 transition-colors shadow-sm cursor-pointer group" onClick={() => setScheduleOpen(true)}>
          <CardContent className="p-8 flex flex-col items-center text-center">
            <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
              <CalendarPlus className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-2xl font-bold mb-2">Schedule Class</h2>
            <p className="text-muted-foreground">Plan ahead with full controls: limits, recording, and automatic calendar invites.</p>
          </CardContent>
        </Card>
      </div>

      <h3 className="text-xl font-bold mb-4">Your Schedule</h3>
      <div className="bg-card rounded-xl border shadow-sm overflow-hidden">
        <div className="grid grid-cols-12 gap-4 p-4 border-b bg-muted/30 font-semibold text-sm text-muted-foreground">
          <div className="col-span-4">Session Title & Class</div>
          <div className="col-span-3">Time</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-3 text-right">Action</div>
        </div>
        
        <div className="divide-y">
          {MOCK_MEETINGS.map((meeting) => (
            <div key={meeting.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/20 transition-colors">
              <div className="col-span-4">
                <p className="font-semibold text-foreground">{meeting.title}</p>
                <p className="text-sm text-muted-foreground">{meeting.class} • {meeting.subject}</p>
              </div>
              <div className="col-span-3">
                <p className="text-sm">{new Date(meeting.startTime).toLocaleDateString()}</p>
                <p className="text-sm text-muted-foreground">{new Date(meeting.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})} ({meeting.duration}m)</p>
              </div>
              <div className="col-span-2">
                <Badge variant={meeting.status === 'ongoing' ? 'default' : meeting.status === 'past' ? 'secondary' : 'outline'}>
                  {meeting.status}
                </Badge>
              </div>
              <div className="col-span-3 flex justify-end">
                {meeting.status === 'ongoing' ? (
                  <Button size="sm" onClick={() => handleJoin(meeting.id)} className="hover-elevate">
                    <Video className="w-4 h-4 mr-2" /> Join
                  </Button>
                ) : meeting.status === 'scheduled' ? (
                  <Button size="sm" variant="outline" onClick={() => handleJoin(meeting.id)}>
                    <Play className="w-4 h-4 mr-2" /> Start
                  </Button>
                ) : (
                  <Button size="sm" variant="ghost">View Recording</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pre-Create Modal */}
      <Dialog open={preCreateOpen} onOpenChange={setPreCreateOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Create Instant Meeting</DialogTitle>
            <DialogDescription>Generate a link immediately for ad-hoc sessions.</DialogDescription>
          </DialogHeader>
          
          {!generatedLink ? (
            <form onSubmit={handlePreCreate} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label htmlFor="title">Session Title</Label>
                <Input id="title" placeholder="e.g. Office Hours" required />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setPreCreateOpen(false)}>Cancel</Button>
                <Button type="submit">Generate Link</Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="space-y-6 pt-4 text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto">
                <Check className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm font-medium mb-2">Meeting Link Generated:</p>
                <div className="flex items-center gap-2 bg-muted p-2 rounded-lg border">
                  <code className="text-xs flex-1 text-left px-2 truncate">{generatedLink}</code>
                  <Button size="icon" variant="ghost" onClick={copyToClipboard} className="shrink-0 h-8 w-8">
                    {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>
              <DialogFooter className="sm:justify-center flex-col sm:flex-row gap-2">
                <Button variant="outline" onClick={() => { setGeneratedLink(""); setPreCreateOpen(false); }}>Close</Button>
                <Button onClick={() => handleJoin('new')}>Open Meeting Room</Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Schedule Modal (Simplified for prototype) */}
      <Dialog open={scheduleOpen} onOpenChange={setScheduleOpen}>
        <DialogContent className="sm:max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Schedule Class Session</DialogTitle>
            <DialogDescription>Setup a future meeting with specific academic parameters.</DialogDescription>
          </DialogHeader>
          
          <form className="space-y-4 pt-4" onSubmit={(e) => { e.preventDefault(); setScheduleOpen(false); }}>
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 space-y-2">
                <Label>Title</Label>
                <Input placeholder="e.g. Intro to Biology - Week 4" required />
              </div>
              <div className="space-y-2">
                <Label>Date</Label>
                <Input type="date" required />
              </div>
              <div className="space-y-2">
                <Label>Time</Label>
                <Input type="time" required />
              </div>
              <div className="space-y-2">
                <Label>Duration (mins)</Label>
                <Input type="number" defaultValue="60" />
              </div>
              <div className="space-y-2">
                <Label>Seat Limit</Label>
                <Input type="number" defaultValue="100" />
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Class / Group</Label>
                <select className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm ring-offset-background focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2">
                  <option>BIO-101</option>
                  <option>CS-202</option>
                  <option>PHY-301</option>
                </select>
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Optional details for students..." />
              </div>
              <div className="col-span-2 flex items-center space-x-2 pt-2 border-t mt-2">
                <Checkbox id="recording" defaultChecked />
                <label htmlFor="recording" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                  Enable automatic cloud recording
                </label>
              </div>
            </div>
            
            <DialogFooter className="pt-4">
              <Button type="button" variant="outline" onClick={() => setScheduleOpen(false)}>Cancel</Button>
              <Button type="submit">Schedule Meeting</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
