import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Download, Filter, FileText, FileSpreadsheet } from "lucide-react";
import { exportPDF, exportExcel } from "@/lib/export-utils";
import { TablePagination } from "@/components/ui/table-pagination";

const ALL_RECORDS = [
  { id: 1, name: 'Rahul Kumar',  studentId: 'STU2024001', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics',  status: 'present', duration: '55m' },
  { id: 2, name: 'Priya Singh',  studentId: 'STU2024002', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics',  status: 'present', duration: '60m' },
  { id: 3, name: 'Amit Patel',   studentId: 'STU2024003', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics',  status: 'absent',  duration: '0m' },
  { id: 4, name: 'Neha Sharma',  studentId: 'STU2024004', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics',  status: 'onDuty',  duration: '0m' },
  { id: 5, name: 'Vikram Gupta', studentId: 'STU2024005', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics',  status: 'present', duration: '40m' },
  { id: 6, name: 'Sneha Reddy',  studentId: 'STU2024006', class: 'MAT-301', date: '2024-03-14', meeting: 'Advanced Mathematics',     status: 'present', duration: '58m' },
  { id: 7, name: 'Arjun Mehta',  studentId: 'STU2024007', class: 'MAT-301', date: '2024-03-14', meeting: 'Advanced Mathematics',     status: 'absent',  duration: '0m' },
  { id: 8, name: 'Kavya Nair',   studentId: 'STU2024008', class: 'PHY-101', date: '2024-03-13', meeting: "Newton's Laws of Motion", status: 'present', duration: '44m' },
  { id: 9, name: 'Rohan Das',    studentId: 'STU2024009', class: 'PHY-101', date: '2024-03-13', meeting: "Newton's Laws of Motion", status: 'onDuty',  duration: '0m' },
  { id: 10, name: 'Ananya Roy',  studentId: 'STU2024010', class: 'ENG-201', date: '2024-03-12', meeting: 'Shakespeare Sonnets',     status: 'present', duration: '60m' },
];

export default function AttendanceReport() {
  const [activeTab, setActiveTab] = useState("all");
  const [filterType, setFilterType] = useState("all");
  const [filterValue, setFilterValue] = useState("all");
  const [dateFilter, setDateFilter] = useState("");
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);

  const handleTabChange = (tab: string) => { setActiveTab(tab); setPage(1); };

  const presentCount = ALL_RECORDS.filter(r => r.status === 'present').length;
  const absentCount  = ALL_RECORDS.filter(r => r.status === 'absent').length;
  const onDutyCount  = ALL_RECORDS.filter(r => r.status === 'onDuty').length;

  // Apply tab filter
  const tabFiltered = ALL_RECORDS.filter(r => {
    if (activeTab === 'present') return r.status === 'present';
    if (activeTab === 'absent')  return r.status === 'absent';
    if (activeTab === 'onduty')  return r.status === 'onDuty';
    return true;
  });

  // Apply sidebar filters
  const displayed = tabFiltered.filter(r => {
    if (filterType === 'class'   && filterValue !== 'all' && r.class !== filterValue) return false;
    if (filterType === 'student' && filterValue !== 'all' && r.studentId !== filterValue) return false;
    if (filterType === 'meeting' && filterValue !== 'all' && r.meeting !== filterValue) return false;
    if (dateFilter && r.date !== dateFilter) return false;
    return true;
  });

  const uniqueClasses  = [...new Set(ALL_RECORDS.map(r => r.class))];
  const uniqueStudents = [...new Set(ALL_RECORDS.map(r => r.studentId))];
  const uniqueMeetings = [...new Set(ALL_RECORDS.map(r => r.meeting))];

  const paginated = displayed.slice((page - 1) * pageSize, page * pageSize);

  const ATT_COLUMNS = ['Student Name', 'Student ID', 'Class', 'Meeting', 'Date', 'Duration', 'Status'];
  const toRows = () =>
    displayed.map(r => [r.name, r.studentId, r.class, r.meeting, r.date, r.duration,
      r.status === 'present' ? 'Present' : r.status === 'absent' ? 'Absent' : 'On Duty']);

  const handleExportPDF = () =>
    exportPDF('Student Attendance', `Filter: ${activeTab} — ${displayed.length} records`, ATT_COLUMNS, toRows());

  const handleExportExcel = () =>
    exportExcel('Attendance_Report', 'Attendance', ATT_COLUMNS, toRows());

  const getValueOptions = () => {
    if (filterType === 'class')   return uniqueClasses.map(c => ({ label: c, value: c }));
    if (filterType === 'student') return uniqueStudents.map(s => ({ label: s, value: s }));
    if (filterType === 'meeting') return uniqueMeetings.map(m => ({ label: m, value: m }));
    return [];
  };

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Student Attendance</h1>
          <p className="text-muted-foreground mt-1">Track presence across all online sessions.</p>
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

      {/* Filter controls */}
      <Card className="mb-6 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 space-y-2 w-full">
              <label className="text-xs font-semibold text-muted-foreground uppercase">Filter By</label>
              <select
                className="w-full h-10 px-3 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary/20"
                value={filterType}
                onChange={e => { setFilterType(e.target.value); setFilterValue('all'); }}
              >
                <option value="all">— No Filter —</option>
                <option value="class">Class-wise</option>
                <option value="student">Student-wise</option>
                <option value="meeting">Meeting-wise</option>
              </select>
            </div>

            {filterType !== 'all' && (
              <div className="flex-1 space-y-2 w-full">
                <label className="text-xs font-semibold text-muted-foreground uppercase">Select Value</label>
                <select
                  className="w-full h-10 px-3 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary/20"
                  value={filterValue}
                  onChange={e => setFilterValue(e.target.value)}
                >
                  <option value="all">All</option>
                  {getValueOptions().map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
            )}

            <div className="flex-1 space-y-2 w-full">
              <label className="text-xs font-semibold text-muted-foreground uppercase">Date</label>
              <Input
                type="date"
                className="h-10"
                value={dateFilter}
                onChange={e => setDateFilter(e.target.value)}
              />
            </div>

            <Button
              variant="outline"
              className="h-10 px-6 w-full md:w-auto"
              onClick={() => { setFilterType('all'); setFilterValue('all'); setDateFilter(''); setActiveTab('all'); setPage(1); }}
            >
              <Filter className="w-4 h-4 mr-2" /> Clear
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Summary stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-muted-foreground font-semibold uppercase">Total</p>
          <p className="text-3xl font-bold mt-1">{ALL_RECORDS.length}</p>
        </div>
        <div className="bg-green-50 dark:bg-green-950/20 border border-green-200 dark:border-green-900 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-green-700 dark:text-green-500 font-semibold uppercase">Present</p>
          <p className="text-3xl font-bold mt-1 text-green-700 dark:text-green-400">{presentCount}</p>
        </div>
        <div className="bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-red-700 dark:text-red-500 font-semibold uppercase">Absent</p>
          <p className="text-3xl font-bold mt-1 text-red-700 dark:text-red-400">{absentCount}</p>
        </div>
        <div className="bg-amber-50 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase">On Duty</p>
          <p className="text-3xl font-bold mt-1 text-amber-700 dark:text-amber-400">{onDutyCount}</p>
        </div>
      </div>

      {/* Table with tab filter */}
      <Card className="shadow-sm overflow-hidden">
        <div className="border-b px-4 py-2 bg-muted/30">
          <Tabs value={activeTab} onValueChange={handleTabChange}>
            <TabsList className="bg-transparent h-10 p-0 space-x-4">
              <TabsTrigger value="all" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md px-4">
                All <span className="ml-1.5 text-[10px] bg-muted rounded-full px-1.5 py-0.5">{ALL_RECORDS.length}</span>
              </TabsTrigger>
              <TabsTrigger value="present" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md px-4 text-green-600">
                Present <span className="ml-1.5 text-[10px] bg-green-100 text-green-700 rounded-full px-1.5 py-0.5">{presentCount}</span>
              </TabsTrigger>
              <TabsTrigger value="absent" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md px-4 text-red-600">
                Absent <span className="ml-1.5 text-[10px] bg-red-100 text-red-700 rounded-full px-1.5 py-0.5">{absentCount}</span>
              </TabsTrigger>
              <TabsTrigger value="onduty" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md px-4 text-amber-600">
                On Duty <span className="ml-1.5 text-[10px] bg-amber-100 text-amber-700 rounded-full px-1.5 py-0.5">{onDutyCount}</span>
              </TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/10 border-b">
              <tr>
                <th className="px-6 py-3 font-semibold">Student</th>
                <th className="px-6 py-3 font-semibold">Class</th>
                <th className="px-6 py-3 font-semibold">Meeting</th>
                <th className="px-6 py-3 font-semibold">Date</th>
                <th className="px-6 py-3 font-semibold">Duration</th>
                <th className="px-6 py-3 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {displayed.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                    No records match the selected filter.
                  </td>
                </tr>
              ) : (
                paginated.map((record) => (
                  <tr key={record.id} className="bg-card hover:bg-muted/30 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-foreground">{record.name}</p>
                      <p className="text-xs text-muted-foreground">{record.studentId}</p>
                    </td>
                    <td className="px-6 py-4 font-medium">{record.class}</td>
                    <td className="px-6 py-4">{record.meeting}</td>
                    <td className="px-6 py-4 text-muted-foreground">{record.date}</td>
                    <td className="px-6 py-4 font-mono">{record.duration}</td>
                    <td className="px-6 py-4 text-right">
                      {record.status === 'present' && <Badge className="bg-green-500/10 text-green-700 border-green-200 hover:bg-green-500/20">Present</Badge>}
                      {record.status === 'absent'  && <Badge className="bg-red-500/10 text-red-700 border-red-200 hover:bg-red-500/20">Absent</Badge>}
                      {record.status === 'onDuty'  && <Badge className="bg-amber-500/10 text-amber-700 border-amber-200 hover:bg-amber-500/20">On Duty</Badge>}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <TablePagination
          total={displayed.length}
          page={page}
          pageSize={pageSize}
          onPageChange={setPage}
          onPageSizeChange={(s) => { setPageSize(s); setPage(1); }}
        />
      </Card>
    </MainLayout>
  );
}
