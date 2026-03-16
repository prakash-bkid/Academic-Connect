// Mock Data layer for the UX Prototype
import { addDays, format, subDays } from "date-fns";

export type Role = 'super_admin' | 'admin' | 'staff' | 'student';

export interface User {
  id: string;
  username: string;
  name: string;
  role: Role;
  avatar?: string;
  class?: string;
  department?: string;
  phone?: string;
  email?: string;
}

// ─── Invite Lists ───────────────────────────────────────────────────────────
export interface InviteStudent {
  id: string; name: string; class: string; phone: string; email: string;
}
export interface InviteStaff {
  id: string; name: string; class: string; department: string; phone: string; email: string;
}
export interface InviteAuthority {
  id: string; name: string; role: string; email: string;
}

export const INVITE_STUDENTS: InviteStudent[] = [
  { id: 'STU2024001', name: 'Rahul Kumar',   class: 'CS-101', phone: '9876543210', email: 'rahul.k@edu.in' },
  { id: 'STU2024002', name: 'Priya Singh',   class: 'CS-101', phone: '9876543211', email: 'priya.s@edu.in' },
  { id: 'STU2024003', name: 'Amit Patel',    class: 'CS-101', phone: '9876543212', email: 'amit.p@edu.in' },
  { id: 'STU2024004', name: 'Neha Sharma',   class: 'MAT-301', phone: '9876543213', email: 'neha.s@edu.in' },
  { id: 'STU2024005', name: 'Vikram Gupta',  class: 'MAT-301', phone: '9876543214', email: 'vikram.g@edu.in' },
  { id: 'STU2024006', name: 'Sneha Reddy',   class: 'PHY-101', phone: '9876543215', email: 'sneha.r@edu.in' },
  { id: 'STU2024007', name: 'Arjun Mehta',   class: 'PHY-101', phone: '9876543216', email: 'arjun.m@edu.in' },
  { id: 'STU2024008', name: 'Kavya Nair',    class: 'ENG-201', phone: '9876543217', email: 'kavya.n@edu.in' },
];

export const INVITE_STAFF: InviteStaff[] = [
  { id: 'STAFF001', name: 'Dr. Sarah Johnson', class: 'MAT-301', department: 'Mathematics',    phone: '9100000001', email: 'sarah.j@edu.in' },
  { id: 'STAFF002', name: 'Prof. Robert Smith', class: 'PHY-101', department: 'Physics',       phone: '9100000002', email: 'robert.s@edu.in' },
  { id: 'STAFF003', name: 'Dr. Emily Chen',    class: 'ENG-201', department: 'English',        phone: '9100000003', email: 'emily.c@edu.in' },
  { id: 'STAFF004', name: 'Dr. Alan Turing',   class: 'CS-101',  department: 'Computer Science', phone: '9100000004', email: 'alan.t@edu.in' },
  { id: 'STAFF005', name: 'Prof. Maria Lopez', class: 'BIO-101', department: 'Biology',        phone: '9100000005', email: 'maria.l@edu.in' },
];

export const INVITE_AUTHORITY: InviteAuthority[] = [
  { id: 'AUTH001', name: 'Dr. Ramesh Kumar',   role: 'Principal',         email: 'principal@edu.in' },
  { id: 'AUTH002', name: 'Prof. Sunita Rao',   role: 'Vice Principal',    email: 'vp@edu.in' },
  { id: 'AUTH003', name: 'Mr. Vijay Mehta',    role: 'Department Head',   email: 'dhead@edu.in' },
  { id: 'AUTH004', name: 'Dr. Anita Sharma',   role: 'Exam Controller',   email: 'exam@edu.in' },
];

export const MOCK_USERS: Record<string, User> = {
  'superadmin': { id: 'U1', username: 'superadmin', name: 'Super Admin', role: 'super_admin' },
  'admin01': { id: 'U2', username: 'admin01', name: 'Admin User', role: 'admin' },
  'STAFF001': { id: 'U3', username: 'STAFF001', name: 'Dr. Sarah Johnson', role: 'staff' },
  'STU2024001': { id: 'U4', username: 'STU2024001', name: 'Rahul Kumar', role: 'student', class: 'CS-101' },
  'STU2024002': { id: 'U5', username: 'STU2024002', name: 'Priya Singh', role: 'student', class: 'CS-101' },
};

export interface Meeting {
  id: string;
  title: string;
  hostName: string;
  startTime: string;
  duration: number;
  status: 'scheduled' | 'ongoing' | 'past' | 'unapproved';
  approvalStatus: 'approved' | 'unapproved' | 'denied';
  participantCount: number;
  subject: string;
  class: string;
}

export const MOCK_MEETINGS: Meeting[] = [
  {
    id: 'M1',
    title: 'Advanced Mathematics - Calculus',
    hostName: 'Dr. Sarah Johnson',
    startTime: format(new Date(), "yyyy-MM-dd'T'10:00:00"),
    duration: 60,
    status: 'ongoing',
    approvalStatus: 'approved',
    participantCount: 45,
    subject: 'Mathematics',
    class: 'MAT-301'
  },
  {
    id: 'M2',
    title: 'Physics 101 - Mechanics',
    hostName: 'Prof. Robert Smith',
    startTime: format(addDays(new Date(), 1), "yyyy-MM-dd'T'14:00:00"),
    duration: 45,
    status: 'scheduled',
    approvalStatus: 'approved',
    participantCount: 0,
    subject: 'Physics',
    class: 'PHY-101'
  },
  {
    id: 'M3',
    title: 'Literature Review Session',
    hostName: 'Dr. Emily Chen',
    startTime: format(addDays(new Date(), 2), "yyyy-MM-dd'T'09:00:00"),
    duration: 90,
    status: 'scheduled',
    approvalStatus: 'unapproved',
    participantCount: 0,
    subject: 'English',
    class: 'ENG-201'
  },
  {
    id: 'M4',
    title: 'Computer Science Basics',
    hostName: 'Dr. Alan Turing',
    startTime: format(subDays(new Date(), 1), "yyyy-MM-dd'T'11:00:00"),
    duration: 60,
    status: 'past',
    approvalStatus: 'approved',
    participantCount: 120,
    subject: 'Computer Science',
    class: 'CS-101'
  }
];

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  timestamp: string;
  isHost?: boolean;
}

export const MOCK_CHAT: ChatMessage[] = [
  { id: 'C1', sender: 'Dr. Sarah Johnson', text: 'Welcome everyone! We will begin in 2 minutes.', timestamp: '10:00 AM', isHost: true },
  { id: 'C2', sender: 'Rahul Kumar', text: 'Good morning professor.', timestamp: '10:01 AM' },
  { id: 'C3', sender: 'Priya Singh', text: 'Will the slides be shared after the class?', timestamp: '10:05 AM' },
];

export interface Question {
  id: string;
  asker: string;
  text: string;
  timestamp: string;
  isAnswered: boolean;
  answer?: string;
}

export const MOCK_QUESTIONS: Question[] = [
  { id: 'Q1', asker: 'Rahul Kumar', text: 'Could you explain the chain rule application again?', timestamp: '10:15 AM', isAnswered: true, answer: 'Yes, I will cover it in the next slide.' },
  { id: 'Q2', asker: 'Amit Patel', text: 'Is this going to be on the midterm?', timestamp: '10:20 AM', isAnswered: false },
];

export interface Attachment {
  id: string;
  name: string;
  size: string;
  type: 'pdf' | 'doc' | 'img';
}

export const MOCK_ATTACHMENTS: Attachment[] = [
  { id: 'A1', name: 'Calculus_Chapter4_Notes.pdf', size: '2.4 MB', type: 'pdf' },
  { id: 'A2', name: 'Assignment_Rubric.doc', size: '150 KB', type: 'doc' },
];

export const MOCK_TREND_DATA = [
  { name: 'Mon', meetings: 12 },
  { name: 'Tue', meetings: 19 },
  { name: 'Wed', meetings: 15 },
  { name: 'Thu', meetings: 22 },
  { name: 'Fri', meetings: 28 },
  { name: 'Sat', meetings: 5 },
  { name: 'Sun', meetings: 2 },
];
