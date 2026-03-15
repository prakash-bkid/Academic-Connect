import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const attendanceTable = pgTable("attendance", {
  id: serial("id").primaryKey(),
  meetingId: integer("meeting_id").notNull(),
  studentId: text("student_id").notNull(),
  studentName: text("student_name").notNull(),
  class: text("class").notNull(),
  status: text("status").notNull().default("absent"), // present, absent, onDuty
  joinTime: timestamp("join_time"),
  leaveTime: timestamp("leave_time"),
  duration: integer("duration"), // minutes
  date: text("date").notNull(),
});

export const insertAttendanceSchema = createInsertSchema(attendanceTable).omit({ id: true });
export type InsertAttendance = z.infer<typeof insertAttendanceSchema>;
export type Attendance = typeof attendanceTable.$inferSelect;
