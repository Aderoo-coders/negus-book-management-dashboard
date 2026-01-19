"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { BookOpen, CheckCircle, Clock } from "lucide-react";
import { trpc } from "@/lib/trpc/client";

export default function DashboardPage() {
    const { data: books, isLoading } = trpc.books.getAll.useQuery();

    const totalBooks = books?.length || 0;
    const completed = books?.filter((b: any) => b.status === "completed").length || 0;
    const reading = books?.filter((b: any) => b.status === "reading").length || 0;

    return (
        <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <h2 className="text-3xl font-bold tracking-tight">Dashboard</h2>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                <Card className="glass">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Total Books</CardTitle>
                        <BookOpen className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-primary">{isLoading ? "..." : totalBooks}</div>
                        <p className="text-xs text-muted-foreground">In your library</p>
                    </CardContent>
                </Card>

                <Card className="glass">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Reading Now</CardTitle>
                        <Clock className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-blue-500">{isLoading ? "..." : reading}</div>
                        <p className="text-xs text-muted-foreground">Books in progress</p>
                    </CardContent>
                </Card>

                <Card className="glass">
                    <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                        <CardTitle className="text-sm font-medium">Completed</CardTitle>
                        <CheckCircle className="h-4 w-4 text-muted-foreground" />
                    </CardHeader>
                    <CardContent>
                        <div className="text-2xl font-bold text-green-500">{isLoading ? "..." : completed}</div>
                        <p className="text-xs text-muted-foreground">Books finished</p>
                    </CardContent>
                </Card>
            </div>
        </div>
    );
}
