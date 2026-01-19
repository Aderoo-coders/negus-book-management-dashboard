"use client";

import { trpc } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Plus, Trash2, Edit } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function BooksPage() {
    const { data: books, refetch } = trpc.books.getAll.useQuery();
    const deleteBook = trpc.books.delete.useMutation({
        onSuccess: () => refetch()
    });

    return (
        <div className="space-y-6 animate-in fade-in zoom-in-95 duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">Library</h2>
                    <p className="text-muted-foreground">Manage your book collection.</p>
                </div>
                <Link href="/books/new">
                    <Button className="gap-2 shadow-lg hover:shadow-xl transition-all">
                        <Plus className="size-4" /> Add Book
                    </Button>
                </Link>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {books?.map((book) => (
                    <Card key={book.id} className="group relative overflow-hidden transition-all hover:shadow-lg border-primary/10 hover:border-primary/30 bg-card/50 backdrop-blur-sm">
                        <div className={cn("absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity z-10")}>
                            <Link href={`/books/${book.id}/edit`}>
                                <Button size="icon" variant="secondary" className="h-8 w-8 shadow-sm">
                                    <Edit className="size-3" />
                                </Button>
                            </Link>
                            <Button size="icon" variant="destructive" className="h-8 w-8 shadow-sm" onClick={() => deleteBook.mutate({ id: book.id })}>
                                <Trash2 className="size-3" />
                            </Button>
                        </div>
                        <CardHeader className="pb-2">
                            <div className="flex justify-between items-start">
                                <CardTitle className="line-clamp-1 text-lg group-hover:text-primary transition-colors">{book.title}</CardTitle>
                            </div>
                            <CardDescription className="line-clamp-1">{book.author}</CardDescription>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-wrap items-center gap-2 mt-2">
                                <span className={cn("px-2.5 py-0.5 rounded-full text-[10px] font-semibold uppercase tracking-wider border",
                                    book.status === 'completed' ? "bg-green-500/10 text-green-500 border-green-500/20" :
                                        book.status === 'reading' ? "bg-blue-500/10 text-blue-500 border-blue-500/20" :
                                            "bg-secondary text-secondary-foreground border-transparent"
                                )}>
                                    {book.status}
                                </span>
                                {book.category && (
                                    <span className="text-[10px] text-muted-foreground bg-muted/50 border border-border px-2.5 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                                        {book.category.name}
                                    </span>
                                )}
                            </div>
                        </CardContent>
                    </Card>
                ))}
                {books?.length === 0 && (
                    <div className="col-span-full flex flex-col items-center justify-center py-20 text-muted-foreground border-2 border-dashed rounded-lg bg-muted/20">
                        <p>No books found.</p>
                        <Link href="/books/new" className="mt-4">
                            <Button variant="outline">Add your first book</Button>
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}
