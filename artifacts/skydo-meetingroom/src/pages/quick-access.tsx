import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import {
  Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogFooter,
} from "@/components/ui/dialog";
import {
  MOCK_MEETINGS,
  INVITE_STUDENTS, INVITE_STAFF, INVITE_AUTHORITY,
} from "@/lib/mock-data";
import {
  PlusCircle, CalendarPlus, Video, Play, Copy, Check, Users,
  Mail, MessageCircle, Search, Send, ChevronRight, CheckSquare
} from "lucide-react";
import { useLocation } from "wouter";

export default function QuickAccess() {
  const [, setLocation] = useLocation();
  const [preCreateOpen, setPreCreateOpen] = useState(false);
  const [scheduleOpen, setScheduleOpen] = useState(false);
  const [bulkInviteOpen, setBulkInviteOpen] = useState(false);
  const [generatedLink, setGeneratedLink] = useState("");
  const [copied, setCopied] = useState(false);
  const [sessionTitle, setSessionTitle] = useState("");

  // Bulk Invite state
  const [inviteTab, setInviteTab] = useState("students");
  const [inviteSearch, setInviteSearch] = useState("");
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());
  const [selectedStaff, setSelectedStaff] = useState<Set<string>>(new Set());
  const [selectedAuth, setSelectedAuth] = useState<Set<string>>(new Set());
  const [inviteSent, setInviteSent] = useState(false);

  const handlePreCreate = (e: React.FormEvent) => {
    e.preventDefault();
    setGeneratedLink("https://skydo.edu/join/m-8x29a-kj9");
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleJoin = (id: string) => setLocation(`/meeting/room?role=presenter&id=${id}`);

  // ── Bulk Invite helpers ──────────────────────────────────────────────────
  const toggleSet = (set: Set<string>, id: string): Set<string> => {
    const next = new Set(set);
    next.has(id) ? next.delete(id) : next.add(id);
    return next;
  };

  const filteredStudents = INVITE_STUDENTS.filter(s =>
    s.name.toLowerCase().includes(inviteSearch.toLowerCase()) ||
    s.id.toLowerCase().includes(inviteSearch.toLowerCase()) ||
    s.class.toLowerCase().includes(inviteSearch.toLowerCase())
  );
  const filteredStaff = INVITE_STAFF.filter(s =>
    s.name.toLowerCase().includes(inviteSearch.toLowerCase()) ||
    s.id.toLowerCase().includes(inviteSearch.toLowerCase()) ||
    s.department.toLowerCase().includes(inviteSearch.toLowerCase())
  );
  const filteredAuth = INVITE_AUTHORITY.filter(a =>
    a.name.toLowerCase().includes(inviteSearch.toLowerCase()) ||
    a.role.toLowerCase().includes(inviteSearch.toLowerCase())
  );

  const totalSelected = selectedStudents.size + selectedStaff.size + selectedAuth.size;

  const selectAllStudents = () => {
    if (selectedStudents.size === filteredStudents.length) {
      setSelectedStudents(new Set());
    } else {
      setSelectedStudents(new Set(filteredStudents.map(s => s.id)));
    }
  };
  const selectAllStaff = () => {
    if (selectedStaff.size === filteredStaff.length) {
      setSelectedStaff(new Set());
    } else {
      setSelectedStaff(new Set(filteredStaff.map(s => s.id)));
    }
  };
  const selectAllAuth = () => {
    if (selectedAuth.size === filteredAuth.length) {
      setSelectedAuth(new Set());
    } else {
      setSelectedAuth(new Set(filteredAuth.map(a => a.id)));
    }
  };

  const handleWhatsAppInvite = () => {
    const msg = encodeURIComponent(`You are invited to join the meeting "${sessionTitle || 'Skydo Session'}".\nClick to join: ${generatedLink || 'https://skydo.edu/join/m-8x29a-kj9'}`);
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  };

  const handleEmailInvite = () => {
    const subject = encodeURIComponent(`Meeting Invite: ${sessionTitle || 'Skydo Session'}`);
    const body = encodeURIComponent(`You are invited to join the Skydo meeting.\n\nTitle: ${sessionTitle || 'Skydo Session'}\nLink: ${generatedLink || 'https://skydo.edu/join/m-8x29a-kj9'}\n\nClick the link to join.`);
    window.open(`mailto:?subject=${subject}&body=${body}`);
  };

  const handleSendInvites = (method: 'whatsapp' | 'email') => {
    if (method === 'whatsapp') handleWhatsAppInvite();
    else handleEmailInvite();
    setInviteSent(true);
    setTimeout(() => setInviteSent(false), 3000);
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
          <div className="col-span-4">Session Title &amp; Class</div>
          <div className="col-span-3">Time</div>
          <div className="col-span-2">Status</div>
          <div className="col-span-3 text-right">Action</div>
        </div>
        <div className="divide-y">
          {MOCK_MEETINGS.map((meeting) => (
            <div key={meeting.id} className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-muted/20 transition-colors">
              <div className="col-span-4">
                <p className="font-semibold text-foreground">{meeting.title}</p>
                <p className="text-sm text-muted-foreground">{meeting.class} · {meeting.subject}</p>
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
              <div className="col-span-3 flex justify-end gap-2">
                {meeting.status === 'ongoing' ? (
                  <>
                    <Button size="sm" onClick={() => handleJoin(meeting.id)} className="hover-elevate">
                      <Video className="w-4 h-4 mr-2" /> Join
                    </Button>
                    <Button size="sm" variant="outline" onClick={() => { setSessionTitle(meeting.title); setBulkInviteOpen(true); }}>
                      <Users className="w-4 h-4 mr-2" /> Invite
                    </Button>
                  </>
                ) : meeting.status === 'scheduled' ? (
                  <>
                    <Button size="sm" variant="outline" onClick={() => handleJoin(meeting.id)}>
                      <Play className="w-4 h-4 mr-2" /> Start
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => { setSessionTitle(meeting.title); setBulkInviteOpen(true); }}>
                      <Users className="w-4 h-4" />
                    </Button>
                  </>
                ) : (
                  <Button size="sm" variant="ghost">View Recording</Button>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* ── Pre-Create Modal ─────────────────────────────────────────────── */}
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
                <Input id="title" placeholder="e.g. Office Hours" required
                  value={sessionTitle} onChange={e => setSessionTitle(e.target.value)} />
              </div>
              <DialogFooter>
                <Button type="button" variant="outline" onClick={() => setPreCreateOpen(false)}>Cancel</Button>
                <Button type="submit">Generate Link</Button>
              </DialogFooter>
            </form>
          ) : (
            <div className="space-y-5 pt-4">
              <div className="text-center">
                <div className="w-14 h-14 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <Check className="w-7 h-7" />
                </div>
                <p className="text-sm font-medium mb-2">Meeting Link Generated:</p>
                <div className="flex items-center gap-2 bg-muted p-2 rounded-lg border">
                  <code className="text-xs flex-1 text-left px-2 truncate">{generatedLink}</code>
                  <Button size="icon" variant="ghost" onClick={copyToClipboard} className="shrink-0 h-8 w-8">
                    {copied ? <Check className="w-4 h-4 text-green-600" /> : <Copy className="w-4 h-4" />}
                  </Button>
                </div>
              </div>

              <div className="border-t pt-4">
                <p className="text-sm font-semibold mb-3 text-muted-foreground">Invite Participants</p>
                <div className="flex gap-2">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white" onClick={handleWhatsAppInvite}>
                    <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={handleEmailInvite}>
                    <Mail className="w-4 h-4 mr-2" /> Email
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={() => { setPreCreateOpen(false); setBulkInviteOpen(true); }}>
                    <Users className="w-4 h-4 mr-2" /> Bulk Invite
                  </Button>
                </div>
              </div>

              <DialogFooter>
                <Button variant="outline" onClick={() => { setGeneratedLink(""); setPreCreateOpen(false); }}>Close</Button>
                <Button onClick={() => handleJoin('new')}>
                  <Video className="w-4 h-4 mr-2" /> Open Room
                </Button>
              </DialogFooter>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* ── Bulk Invite Modal ────────────────────────────────────────────── */}
      <Dialog open={bulkInviteOpen} onOpenChange={(o) => { setBulkInviteOpen(o); if (!o) setInviteSent(false); }}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Users className="w-5 h-5 text-primary" /> Bulk Invite
            </DialogTitle>
            <DialogDescription>
              Select participants and send invites via WhatsApp or Email.
              {sessionTitle && <span className="font-medium text-foreground"> Session: "{sessionTitle}"</span>}
            </DialogDescription>
          </DialogHeader>

          {/* Search */}
          <div className="relative my-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name, ID, class, department…" className="pl-9"
              value={inviteSearch} onChange={e => setInviteSearch(e.target.value)} />
          </div>

          {/* Summary bar */}
          {totalSelected > 0 && (
            <div className="flex items-center gap-2 px-3 py-2 bg-primary/5 border border-primary/20 rounded-lg text-sm">
              <CheckSquare className="w-4 h-4 text-primary" />
              <span className="font-medium text-primary">{totalSelected} selected</span>
              {selectedStudents.size > 0 && <Badge variant="outline" className="text-xs">{selectedStudents.size} students</Badge>}
              {selectedStaff.size > 0 && <Badge variant="outline" className="text-xs">{selectedStaff.size} staff</Badge>}
              {selectedAuth.size > 0 && <Badge variant="outline" className="text-xs">{selectedAuth.size} authority</Badge>}
            </div>
          )}

          {/* Tabs */}
          <Tabs value={inviteTab} onValueChange={setInviteTab} className="flex-1 flex flex-col min-h-0">
            <TabsList className="bg-muted rounded-lg mb-2">
              <TabsTrigger value="students" className="flex-1">
                Students <span className="ml-1.5 text-[10px] bg-background rounded-full px-1.5 py-0.5">{INVITE_STUDENTS.length}</span>
              </TabsTrigger>
              <TabsTrigger value="staff" className="flex-1">
                Staff <span className="ml-1.5 text-[10px] bg-background rounded-full px-1.5 py-0.5">{INVITE_STAFF.length}</span>
              </TabsTrigger>
              <TabsTrigger value="authority" className="flex-1">
                Authority <span className="ml-1.5 text-[10px] bg-background rounded-full px-1.5 py-0.5">{INVITE_AUTHORITY.length}</span>
              </TabsTrigger>
            </TabsList>

            {/* Students tab */}
            <TabsContent value="students" className="flex-1 overflow-y-auto border rounded-lg">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-muted/80 backdrop-blur-sm">
                  <tr>
                    <th className="px-3 py-2 text-left w-10">
                      <Checkbox checked={selectedStudents.size === filteredStudents.length && filteredStudents.length > 0}
                        onCheckedChange={selectAllStudents} />
                    </th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Student ID</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Name</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Class</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Phone</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredStudents.map(s => (
                    <tr key={s.id} className={`hover:bg-muted/40 cursor-pointer transition-colors ${selectedStudents.has(s.id) ? 'bg-primary/5' : ''}`}
                      onClick={() => setSelectedStudents(toggleSet(selectedStudents, s.id))}>
                      <td className="px-3 py-2.5"><Checkbox checked={selectedStudents.has(s.id)} readOnly /></td>
                      <td className="px-3 py-2.5 font-mono text-xs text-primary font-semibold">{s.id}</td>
                      <td className="px-3 py-2.5 font-medium">{s.name}</td>
                      <td className="px-3 py-2.5"><Badge variant="outline" className="text-xs">{s.class}</Badge></td>
                      <td className="px-3 py-2.5 text-muted-foreground">{s.phone}</td>
                      <td className="px-3 py-2.5 text-muted-foreground text-xs">{s.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TabsContent>

            {/* Staff tab */}
            <TabsContent value="staff" className="flex-1 overflow-y-auto border rounded-lg">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-muted/80 backdrop-blur-sm">
                  <tr>
                    <th className="px-3 py-2 text-left w-10">
                      <Checkbox checked={selectedStaff.size === filteredStaff.length && filteredStaff.length > 0}
                        onCheckedChange={selectAllStaff} />
                    </th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Staff ID</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Name</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Class</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Department</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Phone</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredStaff.map(s => (
                    <tr key={s.id} className={`hover:bg-muted/40 cursor-pointer transition-colors ${selectedStaff.has(s.id) ? 'bg-primary/5' : ''}`}
                      onClick={() => setSelectedStaff(toggleSet(selectedStaff, s.id))}>
                      <td className="px-3 py-2.5"><Checkbox checked={selectedStaff.has(s.id)} readOnly /></td>
                      <td className="px-3 py-2.5 font-mono text-xs text-primary font-semibold">{s.id}</td>
                      <td className="px-3 py-2.5 font-medium">{s.name}</td>
                      <td className="px-3 py-2.5"><Badge variant="outline" className="text-xs">{s.class}</Badge></td>
                      <td className="px-3 py-2.5 text-muted-foreground">{s.department}</td>
                      <td className="px-3 py-2.5 text-muted-foreground">{s.phone}</td>
                      <td className="px-3 py-2.5 text-muted-foreground text-xs">{s.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TabsContent>

            {/* Authority tab */}
            <TabsContent value="authority" className="flex-1 overflow-y-auto border rounded-lg">
              <table className="w-full text-sm">
                <thead className="sticky top-0 bg-muted/80 backdrop-blur-sm">
                  <tr>
                    <th className="px-3 py-2 text-left w-10">
                      <Checkbox checked={selectedAuth.size === filteredAuth.length && filteredAuth.length > 0}
                        onCheckedChange={selectAllAuth} />
                    </th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Authority ID</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Name</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Role</th>
                    <th className="px-3 py-2 text-left font-semibold text-muted-foreground text-xs uppercase">Email</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {filteredAuth.map(a => (
                    <tr key={a.id} className={`hover:bg-muted/40 cursor-pointer transition-colors ${selectedAuth.has(a.id) ? 'bg-primary/5' : ''}`}
                      onClick={() => setSelectedAuth(toggleSet(selectedAuth, a.id))}>
                      <td className="px-3 py-2.5"><Checkbox checked={selectedAuth.has(a.id)} readOnly /></td>
                      <td className="px-3 py-2.5 font-mono text-xs text-primary font-semibold">{a.id}</td>
                      <td className="px-3 py-2.5 font-medium">{a.name}</td>
                      <td className="px-3 py-2.5"><Badge className="bg-purple-100 text-purple-700 border-purple-200 text-xs">{a.role}</Badge></td>
                      <td className="px-3 py-2.5 text-muted-foreground text-xs">{a.email}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </TabsContent>
          </Tabs>

          {/* Footer */}
          <div className="border-t pt-4 space-y-3">
            {inviteSent && (
              <div className="flex items-center gap-2 text-green-600 text-sm font-medium bg-green-50 border border-green-200 rounded-lg px-3 py-2">
                <Check className="w-4 h-4" /> Invites sent successfully!
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white" disabled={totalSelected === 0}
                onClick={() => handleSendInvites('whatsapp')}>
                <MessageCircle className="w-4 h-4 mr-2" /> WhatsApp Invite
                {totalSelected > 0 && <span className="ml-1.5 bg-white/20 rounded-full px-1.5 text-xs">{totalSelected}</span>}
              </Button>
              <Button variant="outline" className="flex-1" disabled={totalSelected === 0}
                onClick={() => handleSendInvites('email')}>
                <Mail className="w-4 h-4 mr-2" /> Email Invite
                {totalSelected > 0 && <span className="ml-1.5 bg-muted rounded-full px-1.5 text-xs">{totalSelected}</span>}
              </Button>
              <Button variant="ghost" onClick={() => setBulkInviteOpen(false)}>Cancel</Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      {/* Schedule Modal */}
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
                <select className="w-full h-10 px-3 py-2 rounded-md border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring">
                  <option>CS-101</option>
                  <option>MAT-301</option>
                  <option>PHY-101</option>
                  <option>ENG-201</option>
                </select>
              </div>
              <div className="col-span-2 space-y-2">
                <Label>Description</Label>
                <Textarea placeholder="Optional details for students..." />
              </div>
              <div className="col-span-2 flex items-center space-x-2 pt-2 border-t mt-2">
                <Checkbox id="recording" defaultChecked />
                <label htmlFor="recording" className="text-sm font-medium">Enable automatic cloud recording</label>
              </div>
            </div>
            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setScheduleOpen(false)}>Cancel</Button>
              <Button type="submit">Schedule Meeting</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
