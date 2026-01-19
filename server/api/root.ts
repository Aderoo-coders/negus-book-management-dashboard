import { createTRPCRouter } from "./trpc";
import { booksRouter } from "./routers/books";
import { categoriesRouter } from "./routers/categories";

export const appRouter = createTRPCRouter({
    books: booksRouter,
    categories: categoriesRouter,
});

export type AppRouter = typeof appRouter;
