"use client";

import { trpc } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Trash2, Edit, Book, Heart, HeartOff } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function FavoritesPage() {
    const utils = trpc.useUtils();
    const { data: books, isLoading } = trpc.books.getFavorites.useQuery();

    const toggleFavorite = trpc.books.toggleFavorite.useMutation({
        onSuccess: () => {
            utils.books.getFavorites.invalidate();
            utils.books.getAll.invalidate();
        }
    });

    const deleteBook = trpc.books.delete.useMutation({
        onSuccess: () => utils.books.getFavorites.invalidate()
    });

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Favorite Books</h2>
                    <p className="text-muted-foreground">Your hand-picked collection of favorites.</p>
                </div>
            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 max-w-[1200px]">
                {books?.map((book) => (
                    <Card key={book.id} className="group relative overflow-hidden transition-all duration-500 hover:shadow-[0_20px_50px_rgba(0,0,0,0.2)] border-primary/10 hover:border-primary/30 bg-card/50 backdrop-blur-md flex flex-col h-full border-2">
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

                            <button
                                onClick={() => toggleFavorite.mutate({ id: book.id, isFavorite: false })}
                                className="absolute top-4 right-4 z-10 size-10 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center text-red-500 shadow-xl hover:scale-110 transition-all border border-red-500/20"
                            >
                                <Heart className="size-5 fill-current" />
                            </button>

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
            </div>

            {!isLoading && books?.length === 0 && (
                <div className="flex flex-col items-center justify-center py-32 text-muted-foreground border-2 border-dashed rounded-3xl bg-muted/20 border-primary/10">
                    <div className="p-6 bg-muted rounded-2xl mb-6 shadow-inner">
                        <HeartOff className="size-12 text-muted-foreground/40" />
                    </div>
                    <h3 className="text-2xl font-bold text-foreground">No favorites yet</h3>
                    <p className="mt-2 text-center max-w-[300px]">You haven't marked any books as favorites yet. Click the heart icon on any book to add it here.</p>
                    <Link href="/books" className="mt-8">
                        <Button className="gap-2 rounded-xl">
                            Browse Library
                        </Button>
                    </Link>
                </div>
            )}
        </div>
    );
}
