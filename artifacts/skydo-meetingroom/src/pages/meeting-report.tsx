import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download, Eye, CheckCircle, XCircle, FileText, FileSpreadsheet } from "lucide-react";
import { MOCK_MEETINGS, Meeting } from "@/lib/mock-data";
import { exportPDF, exportExcel } from "@/lib/export-utils";
import { TablePagination } from "@/components/ui/table-pagination";

const TODAY = new Date().toDateString();

export default function MeetingReport() {
  const [activeTab, setActiveTab] = useState("all");
  const [selectedMeeting, setSelectedMeeting] = useState<Meeting | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [meetings, setMeetings] = useState<Meeting[]>(MOCK_MEETINGS);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const handleTabChange = (tab: string) => { setActiveTab(tab); setPage(1); };

  const openDetails = (meeting: Meeting) => {
    setSelectedMeeting(meeting);
    setModalOpen(true);
  };

  const handleApprove = () => {
    if (!selectedMeeting) return;
    setMeetings(prev =>
      prev.map(m => m.id === selectedMeeting.id ? { ...m, approvalStatus: 'approved' as const } : m)
    );
    setModalOpen(false);
  };

  const filtered = meetings.filter(m => {
    if (activeTab === 'today') return new Date(m.startTime).toDateString() === TODAY;
    if (activeTab === 'approved') return m.approvalStatus === 'approved';
    if (activeTab === 'unapproved') return m.approvalStatus === 'unapproved';
    return true;
  });

  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const approvedCount = meetings.filter(m => m.approvalStatus === 'approved').length;
  const unapprovedCount = meetings.filter(m => m.approvalStatus === 'unapproved').length;

  const COLUMNS = ['Title', 'Class', 'Subject', 'Host', 'Date', 'Time', 'Duration (min)', 'Participants', 'Status'];
  const toRows = (data: Meeting[]) =>
    data.map(m => [
      m.title,
      m.class,
      m.subject,
      m.hostName,
      new Date(m.startTime).toLocaleDateString(),
      new Date(m.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      m.duration,
      m.participantCount,
      m.approvalStatus === 'approved' ? 'Approved' : 'Pending',
    ]);

  const handleExportPDF = () =>
    exportPDF('Meeting Statistics', `Filter: ${activeTab} — ${filtered.length} records`, COLUMNS, toRows(filtered));

  const handleExportExcel = () =>
    exportExcel('Meeting_Statistics', 'Meetings', COLUMNS, toRows(filtered));

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Meeting Statistics</h1>
          <p className="text-muted-foreground mt-1">Review session details and approve requests.</p>
        </div>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" className="bg-white hover-elevate">
              <Download className="w-4 h-4 mr-2" /> Export
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem onClick={handleExportPDF}>
              <FileText className="w-4 h-4 mr-2 text-red-500" /> Export PDF
            </DropdownMenuItem>
            <DropdownMenuItem onClick={handleExportExcel}>
              <FileSpreadsheet className="w-4 h-4 mr-2 text-green-600" /> Export Excel (.xlsx)
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6">
        <div className="bg-card border rounded-xl p-4 shadow-sm text-center">
          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1">Total</p>
          <p className="text-2xl font-bold">{meetings.length}</p>
        </div>
        <div className="bg-card border rounded-xl p-4 shadow-sm text-center">
          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1">Duration (Hrs)</p>
          <p className="text-2xl font-bold">14.5</p>
        </div>
        <div className="bg-card border rounded-xl p-4 shadow-sm text-center">
          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-wider mb-1">Participants</p>
          <p className="text-2xl font-bold">342</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 shadow-sm text-center">
          <p className="text-[10px] text-green-700 font-semibold uppercase tracking-wider mb-1">Approved</p>
          <p className="text-2xl font-bold text-green-700">{approvedCount}</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 shadow-sm text-center">
          <p className="text-[10px] text-amber-700 font-semibold uppercase tracking-wider mb-1">Pending</p>
          <p className="text-2xl font-bold text-amber-700">{unapprovedCount}</p>
        </div>
      </div>

      <Card className="shadow-sm overflow-hidden">
        <div className="border-b px-4 py-2 bg-muted/30 overflow-x-auto">
          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList className="bg-transparent h-10 p-0 space-x-2 shrink-0">
              <TabsTrigger value="all" className="data-[state=active]:bg-background rounded-md">
                All Meetings <span className="ml-1.5 text-[10px] bg-muted rounded-full px-1.5 py-0.5">{meetings.length}</span>
              </TabsTrigger>
              <TabsTrigger value="today" className="data-[state=active]:bg-background rounded-md">
                Today
              </TabsTrigger>
              <TabsTrigger value="approved" className="data-[state=active]:bg-background rounded-md">
                Approved <span className="ml-1.5 text-[10px] bg-green-100 text-green-700 rounded-full px-1.5 py-0.5">{approvedCount}</span>
              </TabsTrigger>
              <TabsTrigger value="unapproved" className="data-[state=active]:bg-background rounded-md text-amber-600">
                Unapproved <span className="ml-1.5 text-[10px] bg-amber-100 text-amber-700 rounded-full px-1.5 py-0.5">{unapprovedCount}</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/10 border-b">
              <tr>
                <th className="px-6 py-3 font-semibold">Meeting Info</th>
                <th className="px-6 py-3 font-semibold">Host</th>
                <th className="px-6 py-3 font-semibold">Schedule</th>
                <th className="px-6 py-3 font-semibold">Stats</th>
                <th className="px-6 py-3 font-semibold">Approval</th>
                <th className="px-6 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                    No meetings found for this filter.
                  </td>
                </tr>
              ) : (
                paginated.map((meeting) => (
                  <tr key={meeting.id} className="bg-card hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-foreground">{meeting.title}</p>
                      <p className="text-xs text-muted-foreground">{meeting.class} • {meeting.subject}</p>
                    </td>
                    <td className="px-6 py-4 font-medium">{meeting.hostName}</td>
                    <td className="px-6 py-4">
                      <p className="text-sm">{new Date(meeting.startTime).toLocaleDateString()}</p>
                      <p className="text-xs text-muted-foreground">{new Date(meeting.startTime).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</p>
                    </td>
                    <td className="px-6 py-4">
                      <p className="text-sm">{meeting.duration} mins</p>
                      <p className="text-xs text-muted-foreground">{meeting.participantCount} users</p>
                    </td>
                    <td className="px-6 py-4">
                      {meeting.approvalStatus === 'approved' && <Badge className="bg-green-500/10 text-green-700 border-green-200">Approved</Badge>}
                      {meeting.approvalStatus === 'unapproved' && <Badge className="bg-amber-500/10 text-amber-700 border-amber-200">Pending Approval</Badge>}
                    </td>
                    <td className="px-6 py-4 text-right">
                      <Button variant="ghost" size="sm" onClick={() => openDetails(meeting)}>
                        <Eye className="w-4 h-4 mr-2" /> Details
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <TablePagination
          total={filtered.length}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={(s) => { setPageSize(s); setPage(1); }}
        />
      </Card>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Meeting Details</DialogTitle>
          </DialogHeader>
          {selectedMeeting && (
            <div className="space-y-4 pt-4">
              <div className="bg-muted p-4 rounded-xl space-y-3">
                <div>
                  <p className="text-xs text-muted-foreground uppercase font-semibold">Title</p>
                  <p className="font-medium text-lg">{selectedMeeting.title}</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Host</p>
                    <p className="font-medium">{selectedMeeting.hostName}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Class</p>
                    <p className="font-medium">{selectedMeeting.class} - {selectedMeeting.subject}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Schedule</p>
                    <p className="font-medium">{new Date(selectedMeeting.startTime).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase font-semibold">Duration</p>
                    <p className="font-medium">{selectedMeeting.duration} Minutes</p>
                  </div>
                </div>
              </div>

              {selectedMeeting.approvalStatus === 'unapproved' && (
                <div className="pt-4 flex gap-3 border-t">
                  <Button className="flex-1 bg-green-600 hover:bg-green-700 text-white" onClick={handleApprove}>
                    <CheckCircle className="w-4 h-4 mr-2" /> Approve Request
                  </Button>
                  <Button variant="outline" className="flex-1 text-destructive border-destructive hover:bg-destructive/10" onClick={() => setModalOpen(false)}>
                    <XCircle className="w-4 h-4 mr-2" /> Deny
                  </Button>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
