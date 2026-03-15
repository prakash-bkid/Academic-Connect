import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { meetingsTable, messagesTable, questionsTable, attachmentsTable } from "@workspace/db";
import { eq, and, gte, lte, desc } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  const { status, date, dateFrom, dateTo } = req.query as Record<string, string>;
  let query = db.select().from(meetingsTable);
  const meetings = await db.select().from(meetingsTable).orderBy(desc(meetingsTable.startTime));
  let filtered = meetings;
  if (status === "approved") filtered = meetings.filter(m => m.approvalStatus === "approved");
  else if (status === "unapproved") filtered = meetings.filter(m => m.approvalStatus === "unapproved");
  else if (status === "ongoing") filtered = meetings.filter(m => m.status === "ongoing");
  else if (status === "past") filtered = meetings.filter(m => m.status === "ended");
  else if (status === "upcoming") filtered = meetings.filter(m => m.status === "scheduled");
  return res.json(filtered);
});

router.post("/", async (req, res) => {
  const { title, startTime, duration, seatLimit, enableRecording, class: cls, subject, description, invitees } = req.body;
  const hostId = 3; // default staff
  const hostName = "Dr. Sarah Johnson";
  const joinLink = `https://skydo.meet/${Math.random().toString(36).substring(2, 8)}`;
  const [meeting] = await db.insert(meetingsTable).values({
    title,
    hostId,
    hostName,
    status: "scheduled",
    approvalStatus: "unapproved",
    startTime: new Date(startTime),
    duration: duration || 60,
    joinLink,
    seatLimit: seatLimit || 50,
    class: cls,
    subject,
    description,
    enableRecording: enableRecording || false,
  }).returning();
  return res.status(201).json(meeting);
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [meeting] = await db.select().from(meetingsTable).where(eq(meetingsTable.id, id));
  if (!meeting) return res.status(404).json({ error: "Meeting not found" });
  return res.json(meeting);
});

router.post("/:id/approve", async (req, res) => {
  const id = parseInt(req.params.id);
  const [meeting] = await db.update(meetingsTable)
    .set({ approvalStatus: "approved" })
    .where(eq(meetingsTable.id, id))
    .returning();
  return res.json(meeting);
});

router.post("/:id/deny", async (req, res) => {
  const id = parseInt(req.params.id);
  const { comment } = req.body;
  const [meeting] = await db.update(meetingsTable)
    .set({ approvalStatus: "denied", approvalComment: comment })
    .where(eq(meetingsTable.id, id))
    .returning();
  return res.json(meeting);
});

router.post("/:id/end", async (req, res) => {
  const id = parseInt(req.params.id);
  await db.update(meetingsTable)
    .set({ status: "ended", endTime: new Date() })
    .where(eq(meetingsTable.id, id));
  return res.json({ success: true });
});

router.get("/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const messages = await db.select().from(messagesTable)
    .where(eq(messagesTable.meetingId, id))
    .orderBy(messagesTable.timestamp);
  return res.json(messages);
});

router.post("/:id/messages", async (req, res) => {
  const id = parseInt(req.params.id);
  const { text } = req.body;
  const [message] = await db.insert(messagesTable).values({
    meetingId: id,
    senderId: 3,
    senderName: "Dr. Sarah Johnson",
    senderRole: "staff",
    text,
  }).returning();
  return res.status(201).json(message);
});

router.get("/:id/questions", async (req, res) => {
  const id = parseInt(req.params.id);
  const questions = await db.select().from(questionsTable)
    .where(eq(questionsTable.meetingId, id))
    .orderBy(questionsTable.timestamp);
  return res.json(questions);
});

router.post("/:id/questions", async (req, res) => {
  const id = parseInt(req.params.id);
  const { text } = req.body;
  const [question] = await db.insert(questionsTable).values({
    meetingId: id,
    askerId: 4,
    askerName: "Rahul Kumar",
    text,
    isAnswered: false,
  }).returning();
  return res.status(201).json(question);
});

router.post("/:id/questions/:questionId/answer", async (req, res) => {
  const questionId = parseInt(req.params.questionId);
  const { answer } = req.body;
  const [question] = await db.update(questionsTable)
    .set({ answer, isAnswered: true })
    .where(eq(questionsTable.id, questionId))
    .returning();
  return res.json(question);
});

router.get("/:id/attachments", async (req, res) => {
  const id = parseInt(req.params.id);
  const attachments = await db.select().from(attachmentsTable)
    .where(eq(attachmentsTable.meetingId, id));
  return res.json(attachments);
});

export default router;
