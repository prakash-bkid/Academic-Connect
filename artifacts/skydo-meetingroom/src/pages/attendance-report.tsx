import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, Filter } from "lucide-react";

export default function AttendanceReport() {
  const mockRecords = [
    { id: 1, name: 'Rahul Kumar', studentId: 'STU2024001', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics', status: 'present', duration: '55m' },
    { id: 2, name: 'Priya Singh', studentId: 'STU2024002', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics', status: 'present', duration: '60m' },
    { id: 3, name: 'Amit Patel', studentId: 'STU2024003', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics', status: 'absent', duration: '0m' },
    { id: 4, name: 'Neha Sharma', studentId: 'STU2024004', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics', status: 'onDuty', duration: '0m' },
    { id: 5, name: 'Vikram Gupta', studentId: 'STU2024005', class: 'CS-101', date: '2024-03-15', meeting: 'Computer Science Basics', status: 'present', duration: '40m' },
  ];

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Student Attendance</h1>
          <p className="text-muted-foreground mt-1">Track presence across all online sessions.</p>
        </div>
        <Button variant="outline" className="bg-white hover-elevate">
          <Download className="w-4 h-4 mr-2" /> Export CSV
        </Button>
      </div>

      <Card className="mb-6 shadow-sm">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4 items-end">
            <div className="flex-1 space-y-2 w-full">
              <label className="text-xs font-semibold text-muted-foreground uppercase">Filter Type</label>
              <select className="w-full h-10 px-3 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary/20">
                <option>Class-wise</option>
                <option>Student-wise</option>
                <option>Meeting-wise</option>
                <option>Date-wise</option>
              </select>
            </div>
            <div className="flex-1 space-y-2 w-full">
              <label className="text-xs font-semibold text-muted-foreground uppercase">Select Value</label>
              <select className="w-full h-10 px-3 rounded-md border bg-background text-sm focus:ring-2 focus:ring-primary/20">
                <option>CS-101 (Computer Science)</option>
                <option>MAT-301 (Mathematics)</option>
                <option>PHY-101 (Physics)</option>
              </select>
            </div>
            <div className="flex-1 space-y-2 w-full">
              <label className="text-xs font-semibold text-muted-foreground uppercase">Date Range</label>
              <Input type="date" className="h-10" />
            </div>
            <Button className="h-10 px-8 w-full md:w-auto"><Filter className="w-4 h-4 mr-2"/> Apply</Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-card border rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-muted-foreground font-semibold uppercase">Total</p>
          <p className="text-3xl font-bold mt-1">120</p>
        </div>
        <div className="bg-green-50 dark:bg-green-950/20 border-green-200 dark:border-green-900 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-green-700 dark:text-green-500 font-semibold uppercase">Present</p>
          <p className="text-3xl font-bold mt-1 text-green-700 dark:text-green-400">95</p>
        </div>
        <div className="bg-red-50 dark:bg-red-950/20 border-red-200 dark:border-red-900 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-red-700 dark:text-red-500 font-semibold uppercase">Absent</p>
          <p className="text-3xl font-bold mt-1 text-red-700 dark:text-red-400">15</p>
        </div>
        <div className="bg-amber-50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-900 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-amber-700 dark:text-amber-500 font-semibold uppercase">On Duty</p>
          <p className="text-3xl font-bold mt-1 text-amber-700 dark:text-amber-400">10</p>
        </div>
      </div>

      <Card className="shadow-sm overflow-hidden">
        <div className="border-b px-4 py-2 bg-muted/30">
          <Tabs defaultValue="all">
            <TabsList className="bg-transparent h-10 p-0 space-x-4">
              <TabsTrigger value="all" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md px-4">All</TabsTrigger>
              <TabsTrigger value="present" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md px-4 text-green-600">Present</TabsTrigger>
              <TabsTrigger value="absent" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md px-4 text-red-600">Absent</TabsTrigger>
              <TabsTrigger value="onduty" className="data-[state=active]:bg-background data-[state=active]:shadow-sm rounded-md px-4 text-amber-600">On Duty</TabsTrigger>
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
              {mockRecords.map((record) => (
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
                    {record.status === 'absent' && <Badge className="bg-red-500/10 text-red-700 border-red-200 hover:bg-red-500/20">Absent</Badge>}
                    {record.status === 'onDuty' && <Badge className="bg-amber-500/10 text-amber-700 border-amber-200 hover:bg-amber-500/20">On Duty</Badge>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </MainLayout>
  );
}
