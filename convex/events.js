import { query } from "./_generated/server";
import { v } from "convex/values";

export const getFeaturedEvents = query({
  args: {
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();
    const events = await ctx.db
      .query("events")
      .withIndex("by_start_date")
      .filter((q) => q.gte("startDate", now))
      .order("desc")
      .collect();

    //sort by registrationCount for featured events
    const featured = events
      .sort((a, b) => b.registrationCount - a.registrationCount)
      .slice(0, args.limit ?? 3);
    return featured;
  },
});

//Get events by location
export const getEventsByLocation = query({
  args: {
    city: v.optional(v.string()),
    state: v.optional(v.string()),
    limit: v.optional(v.number()),
  },
  handler: async (ctx, args) => {
    const now = Date.now();

    const events = await ctx.db
      .query("events")
      .withIndex("by_start_date")
      .filter((q) => q.gte("startDate", now))
      .order("asc")
      .collect();

    //filter by city and state
    if (args.city) {
      events = events.filter(
        (event) => event.city.toLowerCase() === args.city.toLowerCase()
      );
    } else if (args.state) {
      events = events.filter(
        (event) => event.state.toLowerCase() === args.state.toLowerCase()
      );
    }
    return events.slice(0, args.limit ?? 4);
  },
});
