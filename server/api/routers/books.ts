import { z } from "zod";
import { createTRPCRouter, protectedProcedure } from "../trpc";
import { books } from "@/lib/db/schema";
import { db } from "@/lib/db";
import { eq, desc, isNull, and } from "drizzle-orm";

export const booksRouter = createTRPCRouter({
    getAll: protectedProcedure.query(async ({ ctx }) => {
        return await db.query.books.findMany({
            where: and(
                isNull(books.deletedAt),
                eq(books.userId, ctx.session.user.id!)
            ),
            with: {
                category: true,
            },
            orderBy: [desc(books.createdAt)],
        });
    }),
    getFavorites: protectedProcedure.query(async ({ ctx }) => {
        return await db.query.books.findMany({
            where: and(
                isNull(books.deletedAt),
                eq(books.userId, ctx.session.user.id!),
                eq(books.isFavorite, true)
            ),
            with: {
                category: true,
            },
            orderBy: [desc(books.createdAt)],
        });
    }),

    getById: protectedProcedure
        .input(z.object({ id: z.string().uuid() }))
        .query(async ({ input, ctx }) => {
            return await db.query.books.findFirst({
                where: and(
                    eq(books.id, input.id),
                    eq(books.userId, ctx.session.user.id!)
                ),
                with: { category: true }
            });
        }),

    create: protectedProcedure
        .input(z.object({
            title: z.string().min(1),
            author: z.string().min(1),
            categoryId: z.string().uuid(),
            publishedYear: z.coerce.number().optional(),
            description: z.string().optional(),
            coverImage: z.string().optional(),
            pages: z.coerce.number().optional(),
            rating: z.coerce.number().min(0).max(5).optional(),
            status: z.enum(['unread', 'reading', 'completed']),
            isFavorite: z.boolean().optional(),
        }))
        .mutation(async ({ input, ctx }) => {
            return await db.insert(books).values({
                userId: ctx.session.user.id!,
                categoryId: input.categoryId,
                title: input.title,
                author: input.author,
                description: input.description,
                publishedYear: input.publishedYear,
                coverImage: input.coverImage,
                pages: input.pages,
                rating: input.rating,
                status: input.status,
                isFavorite: input.isFavorite || false,
            }).returning();
        }),

    update: protectedProcedure
        .input(z.object({
            id: z.string().uuid(),
            title: z.string().min(1).optional(),
            author: z.string().min(1).optional(),
            categoryId: z.string().uuid().optional(),
            status: z.enum(['unread', 'reading', 'completed']).optional(),
            description: z.string().optional(),
            publishedYear: z.coerce.number().optional(),
            coverImage: z.string().optional(),
            pages: z.coerce.number().optional(),
            rating: z.coerce.number().min(0).max(5).optional(),
            isFavorite: z.boolean().optional(),
        }))
        .mutation(async ({ input, ctx }) => {
            const { id, ...data } = input;
            return await db.update(books)
                .set({ ...data, updatedAt: new Date() })
                .where(and(
                    eq(books.id, id),
                    eq(books.userId, ctx.session.user.id!)
                ));
        }),

    delete: protectedProcedure
        .input(z.object({ id: z.string().uuid() }))
        .mutation(async ({ input, ctx }) => {
            return await db.update(books)
                .set({ deletedAt: new Date() })
                .where(and(
                    eq(books.id, input.id),
                    eq(books.userId, ctx.session.user.id!)
                ));
        }),

    toggleFavorite: protectedProcedure
        .input(z.object({ id: z.string().uuid(), isFavorite: z.boolean() }))
        .mutation(async ({ input, ctx }) => {
            return await db.update(books)
                .set({ isFavorite: input.isFavorite, updatedAt: new Date() })
                .where(and(
                    eq(books.id, input.id),
                    eq(books.userId, ctx.session.user.id!)
                ));
        }),
});
