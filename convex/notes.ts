import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

/**
 * Fetch all notes sorted by most recently updated
 */
export const list = query({
  handler: async (ctx) => {
    const notes = await ctx.db
      .query("notes")
      .order("desc")
      .collect();
    
    return notes.sort((a, b) => b.updatedAt - a.updatedAt);
  },
});

/**
 * Fetch a single note by ID
 */
export const get = query({
  args: { id: v.id("notes") },
  handler: async (ctx, args) => {
    return await ctx.db.get(args.id);
  },
});

/**
 * Create a new note with filler text
 */
export const create = mutation({
  handler: async (ctx) => {
    const now = Date.now();
    const id = await ctx.db.insert("notes", {
      body: "# New Note\n\nStart writing your note here...",
      createdAt: now,
      updatedAt: now,
    });
    return id;
  },
});
