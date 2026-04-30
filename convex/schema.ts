import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  enquiries: defineTable({
    name: v.string(),
    phone: v.string(),
    event: v.optional(v.string()),
    date: v.optional(v.string()),
    message: v.optional(v.string()),
    status: v.union(v.literal("new"), v.literal("read"), v.literal("responded")),
    createdAt: v.number(),
  }).index("by_status", ["status"]).index("by_created", ["createdAt"]),
});
