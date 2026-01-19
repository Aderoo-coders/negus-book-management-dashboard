"use client";

import { useState, useEffect } from "react";
import { useRouter, useParams } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";

export default function EditBookPage() {
    const router = useRouter();
    const params = useParams();
    const bookId = params.id as string;

    // States
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [status, setStatus] = useState<"unread" | "reading" | "completed">("unread");

    const { data: book, isLoading: isBookLoading } = trpc.books.getById.useQuery({ id: bookId }, {
        enabled: !!bookId
    });

    const { data: categories } = trpc.categories.getAll.useQuery();

    const updateBook = trpc.books.update.useMutation({
        onSuccess: () => {
            router.push("/books");
        }
    });

    useEffect(() => {
        if (book) {
            setTitle(book.title);
            setAuthor(book.author);
            setCategoryId(book.categoryId);
            setStatus(book.status as any);
        }
    }, [book]);

    if (isBookLoading) {
        return <div className="flex justify-center p-10"><Loader2 className="animate-spin" /></div>;
    }

    if (!book) {
        return <div className="p-10">Book not found</div>;
    }

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        updateBook.mutate({
            id: bookId,
            title,
            author,
            categoryId,
            status,
        });
    };

    return (
        <div className="max-w-xl mx-auto space-y-6">
            <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-fit">
                <ArrowLeft className="size-4" />
                <Link href="/books">Back to Library</Link>
            </div>

            <Card className="border-primary/20 shadow-xl bg-card/60 backdrop-blur-xl">
                <CardHeader>
                    <CardTitle className="text-2xl">Edit Book</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Title</label>
                            <Input
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Author</label>
                            <Input
                                value={author}
                                onChange={(e) => setAuthor(e.target.value)}
                                required
                            />
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Category</label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 outline-none focus:ring-2 focus:ring-ring"
                                value={categoryId}
                                onChange={(e) => setCategoryId(e.target.value)}
                            >
                                <option value="" disabled>Select a category</option>
                                {categories?.map(c => (
                                    <option key={c.id} value={c.id}>{c.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="space-y-2">
                            <label className="text-sm font-medium">Status</label>
                            <select
                                className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 outline-none focus:ring-2 focus:ring-ring"
                                value={status}
                                onChange={(e) => setStatus(e.target.value as "unread" | "reading" | "completed")}
                            >
                                <option value="unread">Unread</option>
                                <option value="reading">Reading</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                        <div className="pt-4 flex justify-end gap-2">
                            <Button type="submit" disabled={updateBook.isPending}>
                                {updateBook.isPending && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                                Save Changes
                            </Button>
                        </div>
                    </form>
                </CardContent>
            </Card>
        </div>
    )
}
