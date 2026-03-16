import { useState } from "react";
import { MainLayout } from "@/components/layout/main-layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import { TablePagination } from "@/components/ui/table-pagination";
import { UserPlus, Search, Eye, EyeOff, Copy, Check, Pencil, Trash2, Users } from "lucide-react";

interface StudentAccount {
  id: string;
  studentId: string;
  name: string;
  class: string;
  phone: string;
  email: string;
  password: string;
  createdAt: string;
  status: 'active' | 'inactive';
}

const INITIAL_STUDENTS: StudentAccount[] = [
  { id: '1', studentId: 'STU2024001', name: 'Rahul Kumar',  class: 'CS-101', phone: '9876543210', email: 'rahul.k@edu.in',  password: 'Stu@1234', createdAt: '2024-01-10', status: 'active' },
  { id: '2', studentId: 'STU2024002', name: 'Priya Singh',  class: 'CS-101', phone: '9876543211', email: 'priya.s@edu.in',  password: 'Stu@1234', createdAt: '2024-01-10', status: 'active' },
  { id: '3', studentId: 'STU2024003', name: 'Amit Patel',   class: 'CS-101', phone: '9876543212', email: 'amit.p@edu.in',   password: 'Stu@5678', createdAt: '2024-01-11', status: 'active' },
  { id: '4', studentId: 'STU2024004', name: 'Neha Sharma',  class: 'MAT-301', phone: '9876543213', email: 'neha.s@edu.in', password: 'Stu@5678', createdAt: '2024-01-11', status: 'inactive' },
];

const CLASSES = ['CS-101', 'MAT-301', 'PHY-101', 'ENG-201', 'BIO-101', 'CHE-101'];

function generateStudentId(existing: StudentAccount[]) {
  const year = new Date().getFullYear();
  const max = existing.reduce((acc, s) => {
    const n = parseInt(s.studentId.replace(/\D/g, '').slice(4));
    return n > acc ? n : acc;
  }, 0);
  return `STU${year}${String(max + 1).padStart(3, '0')}`;
}

export default function StaffManageStudents() {
  const [students, setStudents] = useState<StudentAccount[]>(INITIAL_STUDENTS);
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(5);
  const [createOpen, setCreateOpen] = useState(false);
  const [showPassId, setShowPassId] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);

  // form state
  const [form, setForm] = useState({
    name: '', class: 'CS-101', phone: '', email: '', password: '',
  });
  const [showFormPass, setShowFormPass] = useState(false);
  const [autoGenPass, setAutoGenPass] = useState(true);

  const generatePass = () => Math.random().toString(36).slice(2, 10) + '@Sk';

  const filtered = students.filter(s =>
    s.name.toLowerCase().includes(search.toLowerCase()) ||
    s.studentId.toLowerCase().includes(search.toLowerCase()) ||
    s.class.toLowerCase().includes(search.toLowerCase())
  );
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize);

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const newStudent: StudentAccount = {
      id: Date.now().toString(),
      studentId: generateStudentId(students),
      name: form.name,
      class: form.class,
      phone: form.phone,
      email: form.email,
      password: autoGenPass ? generatePass() : form.password,
      createdAt: new Date().toISOString().slice(0, 10),
      status: 'active',
    };
    setStudents(prev => [newStudent, ...prev]);
    setCreateOpen(false);
    setForm({ name: '', class: 'CS-101', phone: '', email: '', password: '' });
  };

  const toggleStatus = (id: string) =>
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: s.status === 'active' ? 'inactive' : 'active' } : s));

  const handleDelete = (id: string) =>
    setStudents(prev => prev.filter(s => s.id !== id));

  const copyText = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <MainLayout>
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Manage Students</h1>
          <p className="text-muted-foreground mt-1">Create and manage student login accounts for your class</p>
        </div>
        <Button onClick={() => setCreateOpen(true)} className="gap-2">
          <UserPlus className="w-4 h-4" /> Create Student Login
        </Button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4 mb-6">
        <div className="bg-card border rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-muted-foreground font-semibold uppercase mb-1">Total</p>
          <p className="text-2xl font-bold">{students.length}</p>
        </div>
        <div className="bg-green-50 border border-green-200 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-green-700 font-semibold uppercase mb-1">Active</p>
          <p className="text-2xl font-bold text-green-700">{students.filter(s => s.status === 'active').length}</p>
        </div>
        <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 shadow-sm text-center">
          <p className="text-xs text-amber-700 font-semibold uppercase mb-1">Inactive</p>
          <p className="text-2xl font-bold text-amber-700">{students.filter(s => s.status === 'inactive').length}</p>
        </div>
      </div>

      {/* Search */}
      <div className="relative mb-4 max-w-sm">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
        <Input placeholder="Search by name, ID or class…" className="pl-9" value={search}
          onChange={e => { setSearch(e.target.value); setPage(1); }} />
      </div>

      <Card className="shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-muted-foreground uppercase bg-muted/10 border-b">
              <tr>
                <th className="px-4 py-3 font-semibold">Student ID</th>
                <th className="px-4 py-3 font-semibold">Name</th>
                <th className="px-4 py-3 font-semibold">Class</th>
                <th className="px-4 py-3 font-semibold">Phone</th>
                <th className="px-4 py-3 font-semibold">Email</th>
                <th className="px-4 py-3 font-semibold">Password</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {paginated.length === 0 ? (
                <tr><td colSpan={8} className="px-4 py-10 text-center text-muted-foreground">No students found</td></tr>
              ) : (
                paginated.map(s => (
                  <tr key={s.id} className="bg-card hover:bg-muted/20 transition-colors">
                    <td className="px-4 py-3 font-mono text-xs font-semibold text-primary">{s.studentId}</td>
                    <td className="px-4 py-3 font-medium">{s.name}</td>
                    <td className="px-4 py-3"><Badge variant="outline">{s.class}</Badge></td>
                    <td className="px-4 py-3 text-muted-foreground">{s.phone}</td>
                    <td className="px-4 py-3 text-muted-foreground text-xs">{s.email}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-1">
                        <span className="font-mono text-xs">
                          {showPassId === s.id ? s.password : '••••••••'}
                        </span>
                        <Button variant="ghost" size="icon" className="h-6 w-6"
                          onClick={() => setShowPassId(showPassId === s.id ? null : s.id)}>
                          {showPassId === s.id ? <EyeOff className="w-3 h-3" /> : <Eye className="w-3 h-3" />}
                        </Button>
                        <Button variant="ghost" size="icon" className="h-6 w-6"
                          onClick={() => copyText(s.password, s.id)}>
                          {copied === s.id ? <Check className="w-3 h-3 text-green-600" /> : <Copy className="w-3 h-3" />}
                        </Button>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <button onClick={() => toggleStatus(s.id)}>
                        <Badge className={s.status === 'active'
                          ? 'bg-green-100 text-green-700 border-green-200 cursor-pointer hover:bg-green-200'
                          : 'bg-amber-100 text-amber-700 border-amber-200 cursor-pointer hover:bg-amber-200'}>
                          {s.status === 'active' ? 'Active' : 'Inactive'}
                        </Badge>
                      </button>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <Button variant="ghost" size="icon" className="h-7 w-7 text-destructive hover:text-destructive"
                        onClick={() => handleDelete(s.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
        <TablePagination total={filtered.length} page={page} pageSize={pageSize}
          onPageChange={setPage} onPageSizeChange={(s) => { setPageSize(s); setPage(1); }} />
      </Card>

      {/* Create Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-primary" /> Create Student Login
            </DialogTitle>
            <DialogDescription>Fill in the details to create a new student account.</DialogDescription>
          </DialogHeader>
          <form onSubmit={handleCreate} className="space-y-4 pt-2">
            <div className="space-y-2">
              <Label>Full Name *</Label>
              <Input placeholder="e.g. Rahul Kumar" required value={form.name}
                onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Class *</Label>
                <select className="w-full h-10 px-3 rounded-md border bg-background text-sm"
                  value={form.class} onChange={e => setForm(f => ({ ...f, class: e.target.value }))}>
                  {CLASSES.map(c => <option key={c}>{c}</option>)}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Phone *</Label>
                <Input placeholder="10-digit number" required value={form.phone}
                  onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Email *</Label>
              <Input type="email" placeholder="student@edu.in" required value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Password</Label>
                <button type="button" onClick={() => setAutoGenPass(p => !p)}
                  className="text-xs text-primary underline underline-offset-2">
                  {autoGenPass ? 'Set manually' : 'Auto-generate'}
                </button>
              </div>
              {autoGenPass ? (
                <p className="text-xs text-muted-foreground bg-muted rounded-md px-3 py-2">
                  A secure password will be auto-generated and shown after creation.
                </p>
              ) : (
                <div className="relative">
                  <Input type={showFormPass ? 'text' : 'password'} placeholder="Min 8 chars"
                    required value={form.password}
                    onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                  <Button type="button" variant="ghost" size="icon"
                    className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7"
                    onClick={() => setShowFormPass(p => !p)}>
                    {showFormPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </Button>
                </div>
              )}
            </div>

            <DialogFooter>
              <Button type="button" variant="outline" onClick={() => setCreateOpen(false)}>Cancel</Button>
              <Button type="submit"><UserPlus className="w-4 h-4 mr-2" /> Create Account</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </MainLayout>
  );
}
