"use client";

import { useState, useMemo } from "react";
import { trpc } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Edit, Book, Search, Filter, X, SlidersHorizontal } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function BooksPage() {
    const [search, setSearch] = useState("");
    const [sortBy, setSortBy] = useState("newest");

    const { data: books, refetch } = trpc.books.getAll.useQuery();

    const deleteBook = trpc.books.delete.useMutation({
        onSuccess: () => refetch()
    });

    const processedBooks = useMemo(() => {
        if (!books) return [];

        // 1. Filter by search
        let result = books.filter(book =>
            book.title.toLowerCase().includes(search.toLowerCase()) ||
            book.author.toLowerCase().includes(search.toLowerCase())
        );

        // 2. Sort
        return result.sort((a, b) => {
            if (sortBy === "newest") return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
            if (sortBy === "oldest") return new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
            if (sortBy === "title") return a.title.localeCompare(b.title);
            if (sortBy === "rating") return (b.rating || 0) - (a.rating || 0);
            return 0;
        });
    }, [books, search, sortBy]);

    const resetControls = () => {
        setSearch("");
        setSortBy("newest");
    };

    return (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Library</h2>
                    <p className="text-muted-foreground flex items-center gap-2">
                        {processedBooks.length} {processedBooks.length === 1 ? 'book' : 'books'} in your collection
                    </p>
                </div>
                <Link href="/books/new">
                    <Button className="gap-2 shadow-lg shadow-primary/20 hover:shadow-xl transition-all px-6">
                        <Plus className="size-4" /> Add New Book
                    </Button>
                </Link>
            </div>

            {/* Controls Bar */}
            <div className="flex flex-col gap-4 p-4 rounded-2xl bg-card/30 border border-primary/5 shadow-inner backdrop-blur-md">
                <div className="grid gap-4 md:grid-cols-3">
                    {/* Search */}
                    <div className="relative md:col-span-2">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                        <Input
                            placeholder="Search by title or author..."
                            className="pl-10 bg-background/50 border-primary/10 transition-all focus:border-primary/30"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                        {search && (
                            <button
                                onClick={() => setSearch("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                            >
                                <X className="size-4" />
                            </button>
                        )}
                    </div>

                    {/* Sort Dropdown */}
                    <div className="relative">
                        <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground pointer-events-none" />
                        <select
                            className="flex h-10 w-full rounded-md border border-primary/10 bg-background/50 pl-10 pr-3 py-2 text-sm outline-none focus:ring-2 focus:ring-primary/20 appearance-none cursor-pointer"
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                        >
                            <option value="newest">Recently Added</option>
                            <option value="oldest">Oldest First</option>
                            <option value="title">Alphabetical (A-Z)</option>
                            <option value="rating">Top Rated</option>
                        </select>
                    </div>
                </div>

                {(search || sortBy !== "newest") && (
                    <div className="flex justify-end border-t border-primary/5 pt-3">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-8 text-[11px] font-bold uppercase tracking-wider text-muted-foreground hover:text-primary gap-2"
                            onClick={resetControls}
                        >
                            <X className="size-3" /> Reset Controls
                        </Button>
                    </div>
                )}
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 max-w-[1200px]">
                {processedBooks.map((book) => (
                    <Card key={book.id} className="group relative overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-primary/10 hover:border-primary/30 bg-card/50 backdrop-blur-md flex flex-col h-full border-2">
                        {/* Book Cover Container - Wider and more prominent */}
                        <div className="relative aspect-[3/4] overflow-hidden bg-muted shadow-inner">
                            {book.coverImage ? (
                                <img
                                    src={book.coverImage}
                                    alt={book.title}
                                    className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
                                />
                            ) : (
                                <div className="flex flex-col items-center justify-center h-full text-muted-foreground/30 bg-gradient-to-br from-muted to-muted/80">
                                    <Book className="size-16 mb-2 opacity-20" />
                                    <span className="text-xs font-bold uppercase tracking-[0.2em]">No Cover</span>
                                </div>
                            )}

                            {/* Glassmorphism Overlay Actions */}
                            <div className="absolute inset-0 bg-black/40 backdrop-blur-[2px] opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4">
                                <Link href={`/books/${book.id}/edit`}>
                                    <Button size="icon" variant="secondary" className="h-12 w-12 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all bg-white/90 text-primary hover:bg-white">
                                        <Edit className="size-5" />
                                    </Button>
                                </Link>
                                <Button
                                    size="icon"
                                    variant="destructive"
                                    className="h-12 w-12 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all"
                                    onClick={() => deleteBook.mutate({ id: book.id })}
                                >
                                    <Trash2 className="size-5" />
                                </Button>
                            </div>

                            {/* Status Badge - More premium styling */}
                            <div className="absolute top-4 left-4">
                                <span className={cn("px-4 py-1.5 rounded-full text-[11px] font-black uppercase tracking-widest backdrop-blur-xl shadow-2xl border-2 transition-transform group-hover:scale-110",
                                    book.status === 'completed' ? "bg-green-500/30 text-green-100 border-green-500/50" :
                                        book.status === 'reading' ? "bg-blue-500/30 text-blue-100 border-blue-500/50" :
                                            "bg-black/60 text-white border-white/30"
                                )}>
                                    {book.status}
                                </span>
                            </div>
                        </div>

                        <CardHeader className="p-6 pb-2 text-foreground">
                            <CardTitle className="line-clamp-1 text-2xl font-black group-hover:text-primary transition-colors leading-none tracking-tight">
                                {book.title}
                            </CardTitle>
                            <CardDescription className="line-clamp-1 text-base font-semibold text-muted-foreground/80 mt-1">
                                by <span className="text-foreground/80 italic">{book.author}</span>
                            </CardDescription>
                        </CardHeader>

                        <CardContent className="p-6 pt-0 mt-auto flex items-center justify-between">
                            {book.category && (
                                <span className="text-[11px] text-primary font-black bg-primary/10 border-2 border-primary/20 px-4 py-1.5 rounded-xl uppercase tracking-tighter">
                                    {book.category.name}
                                </span>
                            )}
                            <div className="flex gap-0.5">
                                {[...Array(5)].map((_, i) => (
                                    <div key={i} className={cn("size-2.5 rounded-full", i < (book.rating || 0) ? "bg-yellow-400" : "bg-muted")} />
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {processedBooks.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center py-32 text-muted-foreground border-2 border-dashed rounded-3xl bg-muted/20 border-primary/10 animate-in fade-in duration-700">
                        <div className="p-6 bg-muted rounded-2xl mb-6 shadow-inner">
                            <Search className="size-12 text-muted-foreground/40" />
                        </div>
                        <h3 className="text-2xl font-bold text-foreground">No books found</h3>
                        <p className="mt-2 text-center max-w-[300px]">We couldn't find any books matching your search query.</p>
                        <Button
                            variant="outline"
                            className="mt-8 gap-2 border-primary/20 hover:bg-primary/5"
                            onClick={resetControls}
                        >
                            <X className="size-4" /> Clear Search
                        </Button>
                    </div>
                )}
            </div>
        </div>
    );
}
