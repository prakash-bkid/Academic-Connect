import { pgTable, serial, text, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod/v4";

export const attachmentsTable = pgTable("attachments", {
  id: serial("id").primaryKey(),
  meetingId: integer("meeting_id").notNull(),
  uploaderId: integer("uploader_id").notNull(),
  uploaderName: text("uploader_name").notNull(),
  fileName: text("file_name").notNull(),
  fileUrl: text("file_url").notNull(),
  fileSize: integer("file_size"),
  fileType: text("file_type"),
  uploadedAt: timestamp("uploaded_at").defaultNow().notNull(),
});

export const insertAttachmentSchema = createInsertSchema(attachmentsTable).omit({ id: true, uploadedAt: true });
export type InsertAttachment = z.infer<typeof insertAttachmentSchema>;
export type Attachment = typeof attachmentsTable.$inferSelect;
