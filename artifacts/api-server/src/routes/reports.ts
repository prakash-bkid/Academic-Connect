import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { attendanceTable, meetingsTable } from "@workspace/db";
import { eq, and, gte, lte, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/attendance", async (req, res) => {
  const { filterType, filterValue, status, dateFrom, dateTo } = req.query as Record<string, string>;
  let records = await db.select().from(attendanceTable);
  if (status && status !== "all") {
    records = records.filter(r => {
      if (status === "present") return r.status === "present";
      if (status === "absent") return r.status === "absent";
      if (status === "onDuty") return r.status === "onDuty";
      return true;
    });
  }
  const totalPresent = records.filter(r => r.status === "present").length;
  const totalAbsent = records.filter(r => r.status === "absent").length;
  const totalOnDuty = records.filter(r => r.status === "onDuty").length;
  return res.json({ records, totalPresent, totalAbsent, totalOnDuty, total: records.length });
});

router.get("/meetings", async (req, res) => {
  const { filterType, dateFrom, dateTo } = req.query as Record<string, string>;
  let meetings = await db.select().from(meetingsTable).orderBy(desc(meetingsTable.startTime));
  if (filterType === "approved") meetings = meetings.filter(m => m.approvalStatus === "approved");
  else if (filterType === "unapproved") meetings = meetings.filter(m => m.approvalStatus === "unapproved");
  else if (filterType === "today") {
    const today = new Date().toISOString().split("T")[0];
    meetings = meetings.filter(m => m.startTime.toISOString().startsWith(today));
  }
  const totalDuration = meetings.reduce((sum, m) => sum + (m.duration || 0), 0);
  const totalParticipants = meetings.reduce((sum, m) => sum + (m.participantCount || 0), 0);
  const approvedCount = meetings.filter(m => m.approvalStatus === "approved").length;
  const unapprovedCount = meetings.filter(m => m.approvalStatus === "unapproved").length;
  const reportItems = meetings.map(m => ({
    id: m.id,
    title: m.title,
    host: m.hostName,
    date: m.startTime.toISOString(),
    duration: m.duration,
    participantCount: m.participantCount,
    status: m.status,
    approvalStatus: m.approvalStatus,
    hasRecording: m.hasRecording,
  }));
  return res.json({ meetings: reportItems, totalMeetings: meetings.length, totalDuration, totalParticipants, approvedCount, unapprovedCount });
});

export default router;
