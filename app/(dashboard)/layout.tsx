import { Book, LayoutDashboard, Database, User, LogOut } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signOut } from "@/auth";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <div className="flex h-screen w-full flex-col md:flex-row bg-muted/40">
            <aside className="w-full md:w-64 flex-col bg-background border-r hidden md:flex">
                <div className="p-6 border-b flex items-center gap-2">
                    <Book className="size-6 text-primary" />
                    <span className="font-bold text-lg">BookManager</span>
                </div>
                <nav className="flex-1 overflow-y-auto p-4 space-y-2">
                    <Link href="/" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-all">
                        <LayoutDashboard className="size-4" />
                        Dashboard
                    </Link>
                    <Link href="/books" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-all">
                        <Database className="size-4" />
                        Books Library
                    </Link>
                    <Link href="/profile" className="flex items-center gap-3 px-3 py-2 text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-all">
                        <User className="size-4" />
                        Profile
                    </Link>
                </nav>
                <div className="p-4 border-t mt-auto">
                    <form
                        action={async () => {
                            "use server";
                            await signOut({ redirectTo: "/login" });
                        }}
                    >
                        <Button variant="ghost" className="w-full justify-start gap-3" size="sm">
                            <LogOut className="size-4" />
                            Sign Out
                        </Button>
                    </form>
                </div>
            </aside>
            <main className="flex-1 overflow-y-auto">
                <header className="h-14 lg:h-[60px] flex items-center gap-4 border-b bg-background px-6">
                    <div className="flex md:hidden items-center gap-2">
                        <Book className="size-5 text-primary" />
                        <span className="font-bold">BookManager</span>
                    </div>
                    {/* Header content like UserNav could go here */}
                </header>
                <div className="p-4 md:p-6 lg:p-8">
                    {children}
                </div>
            </main>
        </div>
    );
}
