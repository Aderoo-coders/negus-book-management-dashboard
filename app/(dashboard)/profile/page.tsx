import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge"; // Verify this path resolves correctly

import { User, Mail, Calendar, Settings, Shield, Bell, BookOpen, Clock, Award } from "lucide-react";
import { Button } from "@/components/ui/button";

export default async function ProfilePage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    const { user } = session;

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="flex flex-col gap-4">
                <h1 className="text-3xl font-bold tracking-tight">Profile</h1>
                <p className="text-muted-foreground">Manage your account settings and preferences.</p>
            </div>

            <div className="flex flex-col gap-6">
                {/* Hero Profile Card - Vertical Layout */}
                <Card className="overflow-hidden border-none shadow-xl bg-gradient-to-b from-primary/10 to-background">
                    <CardContent className="pt-10 pb-8">
                        <div className="flex flex-col items-center text-center space-y-6">
                            <div className="relative group">
                                <div className="absolute -inset-1 bg-gradient-to-r from-primary to-purple-600 rounded-full blur opacity-40 group-hover:opacity-60 transition duration-1000"></div>
                                <div className="relative size-32 rounded-full border-4 border-background overflow-hidden bg-muted flex items-center justify-center shadow-inner">
                                    {user.image ? (
                                        <img src={user.image} alt={user.name || "User"} className="size-full object-cover" />
                                    ) : (
                                        <User className="size-16 text-muted-foreground" />
                                    )}
                                </div>
                            </div>

                            <div className="space-y-2">
                                <h2 className="text-3xl font-extrabold tracking-tight">{user.name || "User"}</h2>
                                <div className="flex items-center justify-center gap-2 text-muted-foreground">
                                    <Mail className="size-4" />
                                    <p className="text-sm font-medium">{user.email}</p>
                                </div>
                                <div className="pt-2">
                                    <Badge variant="secondary" className="px-4 py-1 text-xs font-bold uppercase tracking-widest border-primary/20 bg-primary/5 text-primary">
                                        Free Plan
                                    </Badge>
                                </div>
                            </div>

                            <div className="flex gap-3 pt-4">
                                <Button className="gap-2 shadow-lg shadow-primary/20">
                                    <Settings className="size-4" />
                                    Account Settings
                                </Button>
                                <Button asChild variant="outline" className="gap-2 bg-background/50 backdrop-blur-sm">
                                    <Link href="/profile/edit">
                                        Edit Profile
                                    </Link>
                                </Button>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Stats Section - Horizontal Row */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <Card className="bg-card/50 backdrop-blur-sm hover:border-primary/50 transition-colors">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-primary/10 rounded-xl">
                                    <BookOpen className="size-6 text-primary" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">12</p>
                                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Books Total</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-card/50 backdrop-blur-sm hover:border-purple-500/50 transition-colors">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-purple-500/10 rounded-xl">
                                    <Clock className="size-6 text-purple-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">48h</p>
                                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Reading Time</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                    <Card className="bg-card/50 backdrop-blur-sm hover:border-orange-500/50 transition-colors">
                        <CardContent className="pt-6">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-orange-500/10 rounded-xl">
                                    <Award className="size-6 text-orange-600" />
                                </div>
                                <div>
                                    <p className="text-2xl font-bold">5</p>
                                    <p className="text-xs text-muted-foreground font-semibold uppercase tracking-wider">Achievements</p>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Detailed Info - Stacked */}
                <div className="grid gap-6">
                    <Card className="border-muted/40 overflow-hidden">
                        <CardHeader className="bg-muted/30 pb-4">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <User className="size-4 text-primary" />
                                Personal Information
                            </CardTitle>
                            <CardDescription>Your personal details and contact information.</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-6">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Full Name</p>
                                    <p className="text-base font-semibold">{user.name || "Not provided"}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Email Address</p>
                                    <p className="text-base font-semibold">{user.email}</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Member Since</p>
                                    <p className="text-base font-semibold">January 2024</p>
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-[0.2em]">Account Status</p>
                                    <div className="flex items-center gap-2">
                                        <div className="size-2 rounded-full bg-green-500 animate-pulse" />
                                        <p className="text-base font-semibold italic text-green-500">Verified</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    <Card className="border-muted/40">
                        <CardHeader className="bg-muted/30 pb-4">
                            <CardTitle className="text-lg flex items-center gap-2">
                                <Shield className="size-4 text-primary" />
                                Security & Preferences
                            </CardTitle>
                            <CardDescription>Manage your security settings and notification preferences.</CardDescription>
                        </CardHeader>
                        <CardContent className="pt-4">
                            <div className="space-y-3">
                                <div className="flex items-center justify-between p-4 rounded-xl border bg-card/50 hover:bg-muted/20 transition-all border-dashed">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-primary/10 rounded-lg">
                                            <Shield className="size-4 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm">Two-Factor Authentication</p>
                                            <p className="text-xs text-muted-foreground">Add an extra layer of security to your account.</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" className="rounded-full px-5">Enable</Button>
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-xl border bg-card/50 hover:bg-muted/20 transition-all border-dashed">
                                    <div className="flex items-center gap-4">
                                        <div className="p-2 bg-primary/10 rounded-lg">
                                            <Bell className="size-4 text-primary" />
                                        </div>
                                        <div>
                                            <p className="font-bold text-sm">Email Notifications</p>
                                            <p className="text-xs text-muted-foreground">Configure how you receive alerts and updates.</p>
                                        </div>
                                    </div>
                                    <Button variant="outline" size="sm" className="rounded-full px-5">Configure</Button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
