import { pgTable, uuid, text, integer, timestamp, pgEnum, primaryKey, boolean } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

export const bookStatusEnum = pgEnum('status', ['unread', 'reading', 'completed']);

export const users = pgTable('user', {
    id: uuid('id').defaultRandom().primaryKey(),
    name: text('name'),
    email: text('email').notNull().unique(),
    emailVerified: timestamp("emailVerified", { mode: "date" }),
    image: text("image"),
    password: text('password'),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const accounts = pgTable(
    "account",
    {
        userId: uuid("userId")
            .notNull()
            .references(() => users.id, { onDelete: "cascade" }),
        type: text("type").notNull(),
        provider: text("provider").notNull(),
        providerAccountId: text("providerAccountId").notNull(),
        refresh_token: text("refresh_token"),
        access_token: text("access_token"),
        expires_at: integer("expires_at"),
        token_type: text("token_type"),
        scope: text("scope"),
        id_token: text("id_token"),
        session_state: text("session_state"),
    },
    (account) => ({
        compoundKey: primaryKey({ columns: [account.provider, account.providerAccountId] }),
    })
);

export const sessions = pgTable("session", {
    sessionToken: text("sessionToken").notNull().primaryKey(),
    userId: uuid("userId")
        .notNull()
        .references(() => users.id, { onDelete: "cascade" }),
    expires: timestamp("expires", { mode: "date" }).notNull(),
});

export const verificationTokens = pgTable(
    "verificationToken",
    {
        identifier: text("identifier").notNull(),
        token: text("token").notNull(),
        expires: timestamp("expires", { mode: "date" }).notNull(),
    },
    (vt) => ({
        compoundKey: primaryKey({ columns: [vt.identifier, vt.token] }),
    })
);

export const categories = pgTable('categories', {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }),
    name: text('name').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

export const books = pgTable('books', {
    id: uuid('id').defaultRandom().primaryKey(),
    userId: uuid('user_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    categoryId: uuid('category_id').references(() => categories.id, { onDelete: 'cascade' }).notNull(),
    title: text('title').notNull(),
    author: text('author').notNull(),
    description: text('description'),
    publishedYear: integer('published_year'),
    coverImage: text('cover_image'),
    pages: integer('pages'),
    rating: integer('rating'),
    status: bookStatusEnum('status').default('unread').notNull(),
    isFavorite: boolean('is_favorite').default(false).notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
    updatedAt: timestamp('updated_at').defaultNow().notNull(),
    deletedAt: timestamp('deleted_at'),
});

export const readingLogs = pgTable('reading_logs', {
    id: uuid('id').defaultRandom().primaryKey(),
    bookId: uuid('book_id').references(() => books.id, { onDelete: 'cascade' }).notNull(),
    startedAt: timestamp('started_at'),
    finishedAt: timestamp('finished_at'),
    progressPercent: integer('progress_percent').default(0),
});

export const messages = pgTable('messages', {
    id: uuid('id').defaultRandom().primaryKey(),
    senderId: uuid('sender_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    receiverId: uuid('receiver_id').references(() => users.id, { onDelete: 'cascade' }).notNull(),
    content: text('content').notNull(),
    createdAt: timestamp('created_at').defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many }) => ({
    books: many(books),
    sentMessages: many(messages, { relationName: 'sentMessages' }),
    receivedMessages: many(messages, { relationName: 'receivedMessages' }),
}));

export const messagesRelations = relations(messages, ({ one }) => ({
    sender: one(users, {
        fields: [messages.senderId],
        references: [users.id],
        relationName: 'sentMessages',
    }),
    receiver: one(users, {
        fields: [messages.receiverId],
        references: [users.id],
        relationName: 'receivedMessages',
    }),
}));

export const categoriesRelations = relations(categories, ({ one, many }) => ({
    user: one(users, {
        fields: [categories.userId],
        references: [users.id],
    }),
    books: many(books),
}));

export const booksRelations = relations(books, ({ one, many }) => ({
    user: one(users, {
        fields: [books.userId],
        references: [users.id],
    }),
    category: one(categories, {
        fields: [books.categoryId],
        references: [categories.id],
    }),
    readingLogs: many(readingLogs),
}));

export const readingLogsRelations = relations(readingLogs, ({ one }) => ({
    book: one(books, {
        fields: [readingLogs.bookId],
        references: [books.id],
    }),
}));
