"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { trpc } from "@/lib/trpc/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { ArrowLeft, Loader2, Plus, Star, BookOpen, Calendar, Hash, Image as ImageIcon, AlignLeft, Save, Trash2 } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { UploadDropzone } from "@/lib/uploadthing";

export default function NewBookPage() {
    const router = useRouter();
    const [title, setTitle] = useState("");
    const [author, setAuthor] = useState("");
    const [description, setDescription] = useState("");
    const [coverImage, setCoverImage] = useState("");
    const [publishedYear, setPublishedYear] = useState("");
    const [pages, setPages] = useState("");
    const [rating, setRating] = useState(0);
    const [newCategory, setNewCategory] = useState("");
    const [categoryId, setCategoryId] = useState("");
    const [isUploading, setIsUploading] = useState(false);

    const utils = trpc.useUtils();
    const { data: categories } = trpc.categories.getAll.useQuery();
    const createBook = trpc.books.create.useMutation({
        onSuccess: () => {
            utils.books.getAll.invalidate();
            router.push("/books");
        }
    });

    const createCategory = trpc.categories.create.useMutation({
        onSuccess: (data: any) => {
            setCategoryId(data[0].id);
            utils.categories.getAll.invalidate();
            setNewCategory("");
        }
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        let finalCatId = categoryId;

        if (!finalCatId && newCategory) {
            try {
                const res = await createCategory.mutateAsync({ name: newCategory });
                finalCatId = res[0].id;
            } catch (err) {
                return;
            }
        }

        if (!finalCatId) return;

        createBook.mutate({
            title,
            author,
            categoryId: finalCatId,
            description,
            coverImage,
            publishedYear: publishedYear ? parseInt(publishedYear) : undefined,
            pages: pages ? parseInt(pages) : undefined,
            rating,
            status: 'unread',
        });
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors w-fit">
                <ArrowLeft className="size-4" />
                <Link href="/books" className="text-sm font-medium">Back to Library</Link>
            </div>

            <div className="grid gap-8 md:grid-cols-3">
                {/* Left Column - Cover Preview & Rating */}
                <div className="space-y-6">
                    <div className="aspect-[2/3] rounded-xl overflow-hidden border-2 border-dashed border-muted-foreground/20 bg-muted/30 flex flex-col items-center justify-center relative group shadow-inner">
                        {coverImage ? (
                            <>
                                <img src={coverImage} alt="Cover Preview" className="size-full object-cover" />
                                <button
                                    type="button"
                                    onClick={() => setCoverImage("")}
                                    className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-2"
                                >
                                    <Trash2 className="size-8" />
                                    <span className="text-xs font-medium">Remove Image</span>
                                </button>
                            </>
                        ) : isUploading ? (
                            <div className="flex flex-col items-center gap-3">
                                <Loader2 className="size-8 animate-spin text-primary" />
                                <p className="text-xs font-medium text-muted-foreground">Uploading cover...</p>
                            </div>
                        ) : (
                            <UploadDropzone
                                endpoint="imageUploader"
                                onUploadBegin={() => setIsUploading(true)}
                                onClientUploadComplete={(res: any) => {
                                    if (res && res[0]) {
                                        setCoverImage(res[0].url);
                                    }
                                    setIsUploading(false);
                                }}
                                onUploadError={(error: Error) => {
                                    alert(`ERROR! ${error.message}`);
                                    setIsUploading(false);
                                }}
                                appearance={{
                                    container: "border-none bg-transparent w-full h-full",
                                    label: "text-primary hover:text-primary/80",
                                    button: "bg-primary text-white ut-ready:bg-primary ut-uploading:cursor-not-allowed",
                                }}
                            />
                        )}
                    </div>

                    <Card className="border-primary/10 bg-card/40 backdrop-blur-sm">
                        <CardContent className="pt-6">
                            <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground mb-3 block text-center">Your Rating</label>
                            <div className="flex gap-1 justify-center">
                                {[1, 2, 3, 4, 5].map((s) => (
                                    <button
                                        key={s}
                                        type="button"
                                        onClick={() => setRating(s)}
                                        className="focus:outline-none transition-transform hover:scale-110 active:scale-90"
                                    >
                                        <Star className={cn("size-7", s <= rating ? "fill-yellow-400 text-yellow-400" : "text-muted-foreground/20")} />
                                    </button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Right Column - Form */}
                <Card className="md:col-span-2 border-primary/10 shadow-2xl bg-card/40 backdrop-blur-xl overflow-hidden">
                    <CardHeader className="bg-primary/5 border-b border-primary/10 mb-6">
                        <CardTitle className="text-2xl font-bold tracking-tight text-primary">Book Details</CardTitle>
                        <CardDescription>Fill in the details to add a new book to your collection.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2 sm:col-span-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                        <BookOpen className="size-3" /> Title
                                    </label>
                                    <Input
                                        placeholder="The Great Gatsby"
                                        value={title}
                                        onChange={(e) => setTitle(e.target.value)}
                                        required
                                        className="bg-background/50 border-primary/10 focus:border-primary/30"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Author</label>
                                    <Input
                                        placeholder="F. Scott Fitzgerald"
                                        value={author}
                                        onChange={(e) => setAuthor(e.target.value)}
                                        required
                                        className="bg-background/50 border-primary/10 focus:border-primary/30"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center justify-between">
                                        Category
                                        {categoryId && (
                                            <button type="button" onClick={() => setCategoryId("")} className="text-[10px] lowercase text-primary hover:underline">clear</button>
                                        )}
                                    </label>
                                    <select
                                        className="flex h-10 w-full rounded-md border border-primary/10 bg-background/50 px-3 py-2 text-sm ring-offset-background outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary/30"
                                        value={categoryId}
                                        onChange={(e) => setCategoryId(e.target.value)}
                                    >
                                        <option value="" disabled>Select a category</option>
                                        {categories?.map((c: any) => (
                                            <option key={c.id} value={c.id}>{c.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {!categoryId && (
                                <div className="p-4 rounded-lg bg-primary/5 border border-primary/10 space-y-3 animate-in fade-in zoom-in-95 duration-300">
                                    <label className="text-xs font-bold uppercase tracking-wider text-primary/70">Or create new category</label>
                                    <div className="flex gap-2">
                                        <Input
                                            placeholder="Biography, Sci-Fi, etc."
                                            value={newCategory}
                                            onChange={(e) => setNewCategory(e.target.value)}
                                            className="bg-background/80 border-primary/10 focus:border-primary/30"
                                        />
                                        <Button
                                            type="button"
                                            variant="secondary"
                                            className="shrink-0 bg-primary/10 hover:bg-primary/20 text-primary border-none"
                                            onClick={() => createCategory.mutate({ name: newCategory })}
                                            disabled={!newCategory || createCategory.isPending}
                                        >
                                            {createCategory.isPending ? <Loader2 className="size-4 animate-spin" /> : <Plus className="size-4" />}
                                        </Button>
                                    </div>
                                </div>
                            )}

                            <div className="grid gap-4 sm:grid-cols-2">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                        <Calendar className="size-3" /> Published Year
                                    </label>
                                    <Input
                                        type="number"
                                        placeholder="1925"
                                        value={publishedYear}
                                        onChange={(e) => setPublishedYear(e.target.value)}
                                        className="bg-background/50 border-primary/10 focus:border-primary/30"
                                    />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                        <Hash className="size-3" /> Total Pages
                                    </label>
                                    <Input
                                        type="number"
                                        placeholder="180"
                                        value={pages}
                                        onChange={(e) => setPages(e.target.value)}
                                        className="bg-background/50 border-primary/10 focus:border-primary/30"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                    <ImageIcon className="size-3" /> Cover Image URL
                                </label>
                                <div className="relative">
                                    <Input
                                        placeholder="https://example.com/cover.jpg"
                                        value={coverImage}
                                        onChange={(e) => setCoverImage(e.target.value)}
                                        className="bg-background/50 border-primary/10 focus:border-primary/30 pr-10"
                                    />
                                    {coverImage && (
                                        <button
                                            type="button"
                                            onClick={() => setCoverImage("")}
                                            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-destructive transition-colors"
                                        >
                                            <Trash2 className="size-4" />
                                        </button>
                                    )}
                                </div>
                                <p className="text-[10px] text-muted-foreground italic">Tip: You can also drag and drop an image into the box on the left.</p>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                                    <AlignLeft className="size-3" /> Description
                                </label>
                                <textarea
                                    className="flex min-h-[120px] w-full rounded-md border border-primary/10 bg-background/50 px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 focus-visible:ring-offset-0 transition-all focus:min-h-[180px] focus:border-primary/30"
                                    placeholder="Write a brief summary of the book..."
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                />
                            </div>

                            <div className="pt-6 flex justify-end gap-3 border-t border-primary/10">
                                <Button asChild variant="ghost" type="button" className="hover:bg-primary/5 hover:text-primary">
                                    <Link href="/books">Cancel</Link>
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={createBook.isPending || isUploading}
                                    className="px-8 shadow-lg shadow-primary/20 bg-primary hover:bg-primary/90 text-white"
                                >
                                    {createBook.isPending ? (
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                    ) : (
                                        <Save className="mr-2 h-4 w-4" />
                                    )}
                                    {createBook.isPending ? "Creating..." : "Create Book"}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
