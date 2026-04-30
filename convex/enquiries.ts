import { mutation, query } from "./_generated/server";
import { v } from "convex/values";

// Save a new enquiry from the contact form
export const submitEnquiry = mutation({
  args: {
    name: v.string(),
    phone: v.string(),
    event: v.optional(v.string()),
    date: v.optional(v.string()),
    message: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const id = await ctx.db.insert("enquiries", {
      ...args,
      status: "new",
      createdAt: Date.now(),
    });
    return { success: true, id };
  },
});

// Get all enquiries (admin use via Convex dashboard)
export const listEnquiries = query({
  args: {},
  handler: async (ctx) => {
    return await ctx.db
      .query("enquiries")
      .withIndex("by_created")
      .order("desc")
      .collect();
  },
});

// Mark an enquiry as read
export const markRead = mutation({
  args: { id: v.id("enquiries") },
  handler: async (ctx, { id }) => {
    await ctx.db.patch(id, { status: "read" });
  },
});
