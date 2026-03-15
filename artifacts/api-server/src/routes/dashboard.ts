import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { meetingsTable } from "@workspace/db";
import { desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/stats", async (_req, res) => {
  const meetings = await db.select().from(meetingsTable).orderBy(desc(meetingsTable.startTime));
  const activeSessions = meetings.filter(m => m.status === "ongoing").length;
  const totalParticipantsNow = meetings.filter(m => m.status === "ongoing").reduce((sum, m) => sum + (m.participantCount || 0), 0);
  const today = new Date().toISOString().split("T")[0];
  const scheduledToday = meetings.filter(m => m.startTime.toISOString().startsWith(today)).length;
  const approvedMeetings = meetings.filter(m => m.approvalStatus === "approved").length;
  const unapprovedMeetings = meetings.filter(m => m.approvalStatus === "unapproved").length;
  const thisMonth = new Date().toISOString().substring(0, 7);
  const totalMeetingsThisMonth = meetings.filter(m => m.startTime.toISOString().startsWith(thisMonth)).length;
  const recentMeetings = meetings.slice(0, 5);

  // Trend data for last 7 days
  const trendData = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split("T")[0];
    return { date: dateStr, count: meetings.filter(m => m.startTime.toISOString().startsWith(dateStr)).length };
  });

  return res.json({ activeSessions, totalParticipantsNow, scheduledToday, approvedMeetings, unapprovedMeetings, totalMeetingsThisMonth, recentMeetings, trendData });
});

export default router;
