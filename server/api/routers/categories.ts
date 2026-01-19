import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";
import { categories } from "@/lib/db/schema";
import { db } from "@/lib/db";
import { eq, or, isNull } from "drizzle-orm";

export const categoriesRouter = createTRPCRouter({
    getAll: protectedProcedure.query(async ({ ctx }) => {
        return await db.query.categories.findMany({
            where: or(
                eq(categories.userId, ctx.session.user.id!),
                isNull(categories.userId)
            ),
        });
    }),
    create: protectedProcedure
        .input(z.object({ name: z.string().min(1) }))
        .mutation(async ({ input, ctx }) => {
            return await db.insert(categories).values({
                name: input.name,
                userId: ctx.session.user.id!,
            }).returning();
        }),
});
