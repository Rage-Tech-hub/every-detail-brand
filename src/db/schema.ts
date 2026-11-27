import { pgTable, uuid, varchar, text, timestamp } from "drizzle-orm/pg-core";

/**
 * Leads submitted from the Every Detail landing page.
 * Kept deliberately small: name, contact, service, area, source.
 */
export const leads = pgTable("leads", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: varchar("name", { length: 120 }).notNull(),
  contact: varchar("contact", { length: 160 }).notNull(),
  vehicle: varchar("vehicle", { length: 160 }).notNull(),
  service: varchar("service", { length: 80 }).notNull(),
  notes: text("notes"),
  source: varchar("source", { length: 60 }).default("landing-page").notNull(),
  createdAt: timestamp("created_at", { withTimezone: true })
    .defaultNow()
    .notNull(),
});

export type Lead = typeof leads.$inferSelect;
