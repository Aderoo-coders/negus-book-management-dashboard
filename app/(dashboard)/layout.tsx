"use client";

import { Book, LayoutDashboard, Database, User, LogOut, MessageSquare, Heart, Bell, Settings } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { signOut, useSession } from "next-auth/react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    const { data: session } = useSession();
    const user = session?.user;

    const isActive = (path: string) => pathname === path;
    const navItemClasses = (path: string) => cn(
        "flex items-center gap-3 px-4 py-3 text-sm font-semibold transition-all group rounded-2xl",
        isActive(path)
            ? "bg-accent/10 text-accent shadow-sm shadow-accent/5"
            : "text-muted-foreground hover:text-accent hover:bg-accent/10"
    );

    return (
        <div className="flex h-screen w-full flex-col md:flex-row bg-background">
            {/* Sidebar */}
            <aside className="w-full md:w-72 flex-col bg-card hidden md:flex">
                {/* <div className="p-8 flex items-center gap-3">
                    <div className="size-11 rounded-2xl bg-primary shadow-lg shadow-primary/20 flex items-center justify-center rotate-3 group-hover:rotate-0 transition-transform">
                        <Book className="size-6 text-primary-foreground" />
                    </div>
                    <span className="font-bold text-2xl tracking-tighter text-foreground">Reader<span className="text-primary italic">Flow</span></span>
                </div> */}

                {/* User Profile Summary in Sidebar */}
                <div className="px-8 py-6 bg-primary/5">
                    <div className="flex items-center gap-4">
                        <div className="size-12 rounded-full border-2 border-primary/20 overflow-hidden bg-muted shadow-sm">
                            {user?.image ? (
                                <img src={user.image} alt={user.name || "User"} className="size-full object-cover" />
                            ) : (
                                <User className="size-full p-2 text-muted-foreground" />
                            )}
                        </div>
                        <div className="flex flex-col min-w-0">
                            <span className="font-bold text-sm truncate text-foreground">{user?.name || "Guest User"}</span>
                            <span className="text-[10px] text-muted-foreground truncate uppercase font-semibold tracking-wider">{user?.email || "No email"}</span>
                        </div>
                    </div>
                </div>

                <nav className="flex-1 overflow-y-auto px-4 py-8 space-y-1.5">
                    <Link href="/" className={navItemClasses("/")}>
                        <LayoutDashboard className="size-5" />
                        Home
                    </Link>
                    <Link href="/books" className={navItemClasses("/books")}>
                        <Database className="size-5" />
                        Books Library
                    </Link>
                    <Link href="/favorites" className={navItemClasses("/favorites")}>
                        <Heart className="size-5" />
                        Favorites
                    </Link>
                    <Link href="/messages" className={navItemClasses("/messages")}>
                        <MessageSquare className="size-5" />
                        Messages
                    </Link>
                    <div className="pt-8 pb-3 px-4">
                        <span className="text-[10px] font-black uppercase tracking-[0.25em] text-foreground">Personal</span>
                    </div>
                    <Link href="/profile" className={navItemClasses("/profile")}>
                        <User className="size-5" />
                        My Profile
                    </Link>
                </nav>

                <div className="p-6 mt-auto">
                    <Button
                        variant="ghost"
                        className="w-full justify-start gap-4 text-muted-foreground hover:text-accent hover:bg-accent/10 rounded-2xl h-12 px-4 cursor-pointer"
                        size="sm"
                        onClick={() => signOut({ callbackUrl: "/login" })}
                    >
                        <LogOut className="size-5" />
                        Sign Out
                    </Button>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
                <header className="h-20 flex items-center justify-between bg-background/50 backdrop-blur-md px-8 z-10">
                    <div className="flex items-center gap-4">
                        <div className="md:hidden flex items-center gap-2">
                            <Book className="size-6 text-primary" />
                            <span className="font-bold text-lg tracking-tight">ReaderFlow</span>
                        </div>
                        <div className="hidden md:block">
                            <h1 className="text-sm font-medium text-muted-foreground">Welcome back, <span className="text-foreground font-black text-base">{user?.name?.split(' ')[0] || "Reader"}</span>!</h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="rounded-2xl text-muted-foreground hover:text-accent hover:bg-accent/10 size-10">
                            <Bell className="size-5" />
                        </Button>
                        <Button variant="ghost" size="icon" className="rounded-2xl text-muted-foreground hover:text-accent hover:bg-accent/10 size-10">
                            <Settings className="size-5" />
                        </Button>
                        <div className="w-1" />
                        <Link href="/profile" className="flex items-center gap-3 pl-2 group">
                            <div className="size-11 rounded-2xl border-2 border-primary/10 overflow-hidden bg-muted group-hover:border-accent transition-all shadow-sm">
                                {user?.image ? (
                                    <img src={user.image} alt={user.name || "User"} className="size-full object-cover" />
                                ) : (
                                    <User className="size-full p-2 text-muted-foreground" />
                                )}
                            </div>
                        </Link>
                    </div>
                </header>

                <main className="flex-1 overflow-y-auto p-6 md:p-10 custom-scrollbar">
                    {children}
                </main>
            </div>
        </div>
    );
}
