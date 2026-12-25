import { crud } from "convex-helpers/server/crud";
import { mutation, query } from "./_generated/server";
import schema from "./schema";
import { requireUserId } from "./lib/auth";
import { v } from "convex/values";

export const { read } = crud(schema, "users", query);

export const updateMe = mutation({
    args: {
        name: v.optional(v.string()),
    },
    handler: async (ctx, args) => {
        const userId = await requireUserId(ctx);
        await ctx.db.patch("users", userId, { name: args.name });
    },
});

export const deleteMe = mutation({
    args: {},
    handler: async (ctx) => {
        const userId = await requireUserId(ctx);

        const likes = await ctx.db
            .query("likes")
            .withIndex("by_liker", (q) => q.eq("likerId", userId))
            .collect();
        await Promise.all(likes.map((like) => ctx.db.delete("likes", like._id)));

        const items = await ctx.db
            .query("items")
            .withIndex("by_author", (q) => q.eq("authorId", userId))
            .collect();
        for (const item of items) {
            const itemLikes = await ctx.db
                .query("likes")
                .withIndex("by_item", (q) => q.eq("itemId", item._id))
                .collect();
            await Promise.all(itemLikes.map((like) => ctx.db.delete("likes", like._id)));
            await ctx.db.delete("items", item._id);
        }

        const conversations = await ctx.db.query("conversations").collect();
        for (const conversation of conversations) {
            if (conversation.buyer !== userId && conversation.seller !== userId) continue;
            const messages = await ctx.db
                .query("messages")
                .withIndex("by_conversation", (q) => q.eq("conversationId", conversation._id))
                .collect();
            await Promise.all(messages.map((message) => ctx.db.delete("messages", message._id)));
            await ctx.db.delete("conversations", conversation._id);
        }

        const evalsAbout = await ctx.db
            .query("evaluations")
            .withIndex("by_reviewUserId", (q) => q.eq("aboutUserId", userId))
            .collect();
        const evalsBy = await ctx.db
            .query("evaluations")
            .withIndex("by_authorId", (q) => q.eq("authorId", userId))
            .collect();
        await Promise.all(
            [...evalsAbout, ...evalsBy].map((evaluation) =>
                ctx.db.delete("evaluations", evaluation._id),
            ),
        );

        const accounts = await ctx.db
            .query("authAccounts")
            .withIndex("userIdAndProvider", (q) => q.eq("userId", userId))
            .collect();
        await Promise.all(accounts.map((account) => ctx.db.delete("authAccounts", account._id)));

        const sessions = await ctx.db
            .query("authSessions")
            .withIndex("userId", (q) => q.eq("userId", userId))
            .collect();
        await Promise.all(sessions.map((session) => ctx.db.delete("authSessions", session._id)));

        await ctx.db.delete("users", userId);
    },
});

export const me = query({
    args: {},
    handler: async (ctx) => {
        const userId = await requireUserId(ctx);

        const user = await ctx.db.get("users", userId);
        if (!user) throw new Error("Utilisateur introuvable");
        return user
    },
});

export const getEvalsAboutUser = query({
    args: {
        userId: v.id("users")
    },
    handler: async (ctx, args) => {
        return await ctx.db.query("evaluations").withIndex("by_reviewUserId",
            (q) => q.eq("aboutUserId", args.userId)
        ).collect()
    },
});


export const getEvalAverageAboutUser = query({
    args: {
        userId: v.id("users")
    },
    handler: async (ctx, args) => {
        const evaluations = await ctx.db.query("evaluations").withIndex("by_reviewUserId",
            (q) => q.eq("aboutUserId", args.userId)
        ).collect()
        let average = 0
        for (const evaluation of evaluations) {
            average += evaluation.stars
        }
        average = evaluations.length > 0 ? average / evaluations.length : 0
        return { average, numberOfReviews: evaluations.length }
    },
});