import { pgTable, text, timestamp, uuid } from "drizzle-orm/pg-core";


export const users = pgTable("users", {
    userId: uuid("user_id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    password: text("password").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const whiteboard = pgTable("whiteboard", {
    whiteboardId: uuid("whiteboard_id").defaultRandom().primaryKey(),
    title: text("title").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const whiteboardContent = pgTable("whiteboard_content", {
    contentId: uuid("content_id").defaultRandom().primaryKey(),
    whiteboardId: uuid("whiteboard_id").notNull().references(() => whiteboard.whiteboardId),
    content: text("content").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});

export const whiteboardComments = pgTable("whiteboard_comments", {
    commentId: uuid("comment_id").defaultRandom().primaryKey(),
    whiteboardId: uuid("whiteboard_id").notNull().references(() => whiteboard.whiteboardId),
    userId: uuid("user_id").notNull().references(() => users.userId),
    comment: text("comment").notNull(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow().notNull(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow().notNull(),
});