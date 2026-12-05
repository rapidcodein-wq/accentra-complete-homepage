import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";
export const consultations = sqliteTable("consultations", { id: text("id").primaryKey(), name: text("name").notNull(), email: text("email").notNull(), firm: text("firm").notNull(), service: text("service").notNull(), message: text("message").notNull(), createdAt: text("created_at").notNull() });

export const clientReviews = sqliteTable("client_reviews", {
  id: text("id").primaryKey(),
  name: text("name").notNull(),
  firm: text("firm").notNull(),
  email: text("email").notNull(),
  service: text("service").notNull(),
  rating: integer("rating").notNull(),
  review: text("review").notNull(),
  createdAt: text("created_at").notNull(),
}, table => [index("client_reviews_email_created_at").on(table.email, table.createdAt)]);
