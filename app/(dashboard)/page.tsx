"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { BookOpen, CheckCircle, Clock, Star, TrendingUp, History, ArrowRight } from "lucide-react";
import { trpc } from "@/lib/trpc/client";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function DashboardPage() {
    const { data: books, isLoading } = trpc.books.getAll.useQuery();

    const totalBooks = books?.length || 0;
    const completed = books?.filter((b: any) => b.status === "completed").length || 0;
    const reading = books?.filter((b: any) => b.status === "reading").length || 0;

    // Derived data for Popular and Recent sections
    const popularBooks = [...(books || [])].sort((a, b) => (b.rating || 0) - (a.rating || 0)).slice(0, 3);
    const recentActivity = [...(books || [])].sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime()).slice(0, 5);

    return (
        <div className="space-y-8 animate-in fade-in duration-700">
            {/* Stats Overview */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Card className="relative overflow-hidden border-primary/10 bg-card shadow-sm group hover:shadow-xl hover:shadow-primary/5 transition-all duration-500 rounded-3xl border-2">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-125 group-hover:opacity-[0.07] transition-all duration-700">
                        <BookOpen className="size-24 text-primary" />
                    </div>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Library Size</CardTitle>
                        <div className="size-8 rounded-xl bg-primary/10 flex items-center justify-center">
                            <BookOpen className="size-4 text-primary" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black text-primary tracking-tight">{isLoading ? "..." : totalBooks}</div>
                        <p className="text-[10px] font-bold text-muted-foreground mt-1 uppercase tracking-tighter">Total Books Collected</p>
                    </CardContent>
                </Card>

                <Card className="relative overflow-hidden border-orange-500/10 bg-card shadow-sm group hover:shadow-xl hover:shadow-orange-500/5 transition-all duration-500 rounded-3xl border-2">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-125 group-hover:opacity-[0.07] transition-all duration-700">
                        <Clock className="size-24 text-orange-600" />
                    </div>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Currently Reading</CardTitle>
                        <div className="size-8 rounded-xl bg-orange-500/10 flex items-center justify-center">
                            <Clock className="size-4 text-orange-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black text-orange-600 tracking-tight">{isLoading ? "..." : reading}</div>
                        <p className="text-[10px] font-bold text-muted-foreground mt-1 uppercase tracking-tighter">Active Progress</p>
                    </CardContent>
                </Card>

                <Card className="relative overflow-hidden border-emerald-600/10 bg-card shadow-sm group hover:shadow-xl hover:shadow-emerald-600/5 transition-all duration-500 rounded-3xl border-2">
                    <div className="absolute top-0 right-0 p-8 opacity-[0.03] group-hover:scale-125 group-hover:opacity-[0.07] transition-all duration-700">
                        <CheckCircle className="size-24 text-emerald-600" />
                    </div>
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Completed</CardTitle>
                        <div className="size-8 rounded-xl bg-emerald-600/10 flex items-center justify-center">
                            <CheckCircle className="size-4 text-emerald-600" />
                        </div>
                    </CardHeader>
                    <CardContent>
                        <div className="text-4xl font-black text-emerald-600 tracking-tight">{isLoading ? "..." : completed}</div>
                        <p className="text-[10px] font-bold text-muted-foreground mt-1 uppercase tracking-tighter">Knowledge Gained</p>
                    </CardContent>
                </Card>
            </div>

            <div className="grid gap-8 lg:grid-cols-3">
                {/* Popular Books Section */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <div className="size-8 rounded-lg bg-orange-500/10 flex items-center justify-center">
                                <TrendingUp className="size-4 text-orange-500" />
                            </div>
                            <h3 className="text-xl font-bold tracking-tight">Popular in Your Library</h3>
                        </div>
                        <Link href="/books" className="text-xs font-bold text-primary hover:underline flex items-center gap-1">
                            View All <ArrowRight className="size-3" />
                        </Link>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-3">
                        {popularBooks.map((book) => (
                            <Card key={book.id} className="group overflow-hidden border-primary/5 bg-card/30 hover:bg-card/60 transition-all rounded-2xl border-2">
                                <Link href={`/books/${book.id}/edit`}>
                                    <div className="aspect-[3/4] overflow-hidden bg-muted relative">
                                        {book.coverImage ? (
                                            <img src={book.coverImage} alt={book.title} className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                        ) : (
                                            <div className="size-full flex items-center justify-center text-muted-foreground/30">
                                                <BookOpen className="size-8" />
                                            </div>
                                        )}
                                        <div className="absolute top-2 right-2 size-8 rounded-lg bg-black/60 backdrop-blur-md flex items-center justify-center text-yellow-400 group-hover:scale-110 transition-transform">
                                            <Star className="size-4 fill-current" />
                                        </div>
                                    </div>
                                    <CardHeader className="p-3">
                                        <CardTitle className="text-sm font-bold truncate group-hover:text-primary transition-colors">{book.title}</CardTitle>
                                        <CardDescription className="text-[10px] truncate">{book.author}</CardDescription>
                                    </CardHeader>
                                </Link>
                            </Card>
                        ))}
                        {popularBooks.length === 0 && !isLoading && (
                            <div className="col-span-full py-12 flex flex-col items-center justify-center bg-muted/20 border-2 border-dashed rounded-3xl border-primary/10">
                                <Star className="size-8 text-muted-foreground/20 mb-2" />
                                <p className="text-xs text-muted-foreground font-medium">Rate your books to see them here!</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Recent Activity / Order Section */}
                <div className="space-y-4">
                    <div className="flex items-center gap-2">
                        <div className="size-8 rounded-lg bg-purple-500/10 flex items-center justify-center">
                            <History className="size-4 text-purple-500" />
                        </div>
                        <h3 className="text-xl font-bold tracking-tight">Recent Activity</h3>
                    </div>

                    <Card className="border-primary/5 bg-card/30 backdrop-blur-xl rounded-2xl border-2">
                        <CardContent className="p-4 space-y-4">
                            {recentActivity.map((book, idx) => (
                                <div key={book.id} className="flex items-center gap-3 group">
                                    <div className="size-10 rounded-xl bg-muted overflow-hidden shrink-0 border border-primary/5">
                                        {book.coverImage ? (
                                            <img src={book.coverImage} alt="" className="size-full object-cover" />
                                        ) : (
                                            <div className="size-full flex items-center justify-center"><BookOpen className="size-4 text-muted-foreground/30" /></div>
                                        )}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h4 className="text-[13px] font-bold truncate group-hover:text-primary transition-colors">{book.title}</h4>
                                        <p className="text-[10px] text-muted-foreground">
                                            Updated {new Date(book.updatedAt).toLocaleDateString()} • <span className="capitalize">{book.status}</span>
                                        </p>
                                    </div>
                                    {idx < recentActivity.length - 1 && <div className="absolute left-9 translate-y-8 w-px h-4 bg-primary/5" />}
                                </div>
                            ))}
                            {recentActivity.length === 0 && !isLoading && (
                                <p className="text-xs text-muted-foreground text-center py-8">No recent activity found.</p>
                            )}
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
