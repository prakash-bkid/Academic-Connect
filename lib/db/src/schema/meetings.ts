import { pgTable, serial, text, timestamp, integer, boolean } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const meetingsTable = pgTable("meetings", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  hostId: integer("host_id").notNull(),
  hostName: text("host_name").notNull(),
  status: text("status").notNull().default("scheduled"), // scheduled, ongoing, ended
  approvalStatus: text("approval_status").notNull().default("unapproved"), // approved, unapproved, denied
  approvalComment: text("approval_comment"),
  startTime: timestamp("start_time").notNull(),
  endTime: timestamp("end_time"),
  duration: integer("duration"), // minutes
  joinLink: text("join_link"),
  seatLimit: integer("seat_limit").default(50),
  participantCount: integer("participant_count").default(0),
  isRecording: boolean("is_recording").default(false),
  hasRecording: boolean("has_recording").default(false),
  recordingUrl: text("recording_url"),
  class: text("class"),
  subject: text("subject"),
  description: text("description"),
  enableRecording: boolean("enable_recording").default(false),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const insertMeetingSchema = createInsertSchema(meetingsTable).omit({ id: true, createdAt: true });
export type InsertMeeting = z.infer<typeof insertMeetingSchema>;
export type Meeting = typeof meetingsTable.$inferSelect;
