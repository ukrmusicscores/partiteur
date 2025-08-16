import { sql } from "drizzle-orm";
import { pgTable, text, varchar, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const scores = pgTable("scores", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  composer: text("composer").notNull(),
  category: text("category").notNull(), // "folk", "composers", "spiritual"
  voicing: text("voicing").notNull(), // "SATB", "SSA", etc.
  rating: integer("rating").notNull().default(0), // out of 5
  views: integer("views").notNull().default(0),
  imageUrl: text("image_url").notNull(),
  pdfUrl: text("pdf_url").notNull(),
  description: text("description"),
  difficulty: text("difficulty").notNull().default("intermediate"), // "beginner", "intermediate", "advanced"
  createdAt: timestamp("created_at").defaultNow()
});

export const videos = pgTable("videos", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  performer: text("performer").notNull(),
  duration: text("duration").notNull(), // "5:23" format
  videoUrl: text("video_url").notNull(),
  thumbnailUrl: text("thumbnail_url").notNull(),
  scoreId: varchar("score_id").references(() => scores.id),
  views: integer("views").notNull().default(0),
  createdAt: timestamp("created_at").defaultNow()
});

export const news = pgTable("news", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  title: text("title").notNull(),
  excerpt: text("excerpt").notNull(),
  content: text("content").notNull(),
  category: text("category").notNull(), // "festivals", "releases", "education"
  imageUrl: text("image_url").notNull(),
  publishedAt: timestamp("published_at").defaultNow(),
  createdAt: timestamp("created_at").defaultNow()
});

export const insertScoreSchema = createInsertSchema(scores).omit({
  id: true,
  createdAt: true
});

export const insertVideoSchema = createInsertSchema(videos).omit({
  id: true,
  createdAt: true
});

export const insertNewsSchema = createInsertSchema(news).omit({
  id: true,
  createdAt: true
});

export type InsertScore = z.infer<typeof insertScoreSchema>;
export type Score = typeof scores.$inferSelect;

export type InsertVideo = z.infer<typeof insertVideoSchema>;
export type Video = typeof videos.$inferSelect;

export type InsertNews = z.infer<typeof insertNewsSchema>;
export type News = typeof news.$inferSelect;
