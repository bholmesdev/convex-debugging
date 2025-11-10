import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  notes: defineTable({
    body: v.string(),
    createdAt: v.number(),
    updatedAt: v.number(),
  }),
});
