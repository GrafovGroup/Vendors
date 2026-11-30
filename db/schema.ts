import { index, integer, sqliteTable, text } from "drizzle-orm/sqlite-core";

export const requests = sqliteTable("requests", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  reference: text("reference").notNull().unique(),
  requestId: text("request_id").notNull().unique(),
  payloadHash: text("payload_hash").notNull(),
  createdAt: text("created_at").notNull(),
  kind: text("kind").notNull(),
  language: text("language").notNull(),
  name: text("name").notNull(),
  email: text("email").notNull(),
  company: text("company").notNull(),
  province: text("province").notNull(),
  city: text("city").notNull(),
  postalCode: text("postal_code").notNull(),
  service: text("service").notNull(),
  phone: text("phone").notNull(),
  siteType: text("site_type").notNull(),
  headcount: text("headcount").notNull(),
  details: text("details").notNull(),
  consentVersion: text("consent_version").notNull(),
  intent: text("intent").notNull().default(""),
  preferredContact: text("preferred_contact").notNull().default("email"),
  placeId: text("place_id").notNull().default(""),
  answers: text("answers").notNull().default("{}"),
  sites: text("sites").notNull().default("[]"),
  workNotes: text("work_notes").notNull().default(""),
  partnerDecision: text("partner_decision").notNull().default("pending"),
  owner: text("owner").notNull().default(""),
  feeTerms: text("fee_terms").notNull().default(""),
  handoffLog: text("handoff_log").notNull().default("[]"),
  handoffAt: text("handoff_at").notNull().default(""),
  status: text("status").notNull().default("new"),
  fulfillment: text("fulfillment").notNull().default("unassigned"),
  assignedTo: text("assigned_to").notNull().default(""),
  revision: integer("revision").notNull().default(0),
});

export const intakeGuardKey = sqliteTable("intake_guard_key", {
  purpose: text("purpose").primaryKey(),
  secret: text("secret").notNull(),
});

export const intakeRateWindows = sqliteTable("intake_rate_windows", {
  bucket: text("bucket").primaryKey(),
  expiresAt: integer("expires_at").notNull(),
  attempts: integer("attempts").notNull(),
}, (table) => [index("intake_rate_expiry").on(table.expiresAt)]);

export const operatorPacks = sqliteTable("operator_packs", {
  id: integer("id").primaryKey({ autoIncrement: true }),
  scopeKey: text("scope_key").notNull().unique(),
  packet: text("packet").notNull(),
  updatedAt: text("updated_at").notNull(),
  revision: integer("revision").notNull().default(0),
});
