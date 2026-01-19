"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Mail, Save } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { CardContent } from "@/components/ui/card";

interface EditProfileFormProps {
    user: {
        name?: string | null;
        email?: string | null;
        image?: string | null;
    };
}

export function EditProfileForm({ user }: EditProfileFormProps) {
    const [isSaving, setIsSaving] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSaving(true);

        // Simulate API call
        await new Promise((resolve) => setTimeout(resolve, 1000));

        setIsSaving(false);
        setShowSuccess(true);

        // Hide success message after 3 seconds
        setTimeout(() => setShowSuccess(false), 3000);
    };

    return (
        <CardContent className="space-y-8">
            {showSuccess && (
                <div className="bg-green-500/10 border border-green-500/20 text-green-500 px-4 py-3 rounded-lg text-sm font-medium animate-in fade-in slide-in-from-top-2 duration-300">
                    Profile updated successfully!
                </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            Full Name
                        </label>
                        <div className="relative">
                            <User className="absolute left-3 top-3 size-4 text-muted-foreground" />
                            <Input
                                id="name"
                                placeholder="John Doe"
                                defaultValue={user.name || ""}
                                className="pl-10"
                                required
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                            Email Address
                        </label>
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 size-4 text-muted-foreground" />
                            <Input
                                id="email"
                                type="email"
                                placeholder="john@example.com"
                                defaultValue={user.email || ""}
                                disabled
                                className="pl-10 bg-muted/50 cursor-not-allowed"
                            />
                        </div>
                        <p className="text-[10px] text-muted-foreground">Email cannot be changed directly.</p>
                    </div>
                </div>

                <div className="space-y-2">
                    <label htmlFor="bio" className="text-xs font-bold uppercase tracking-wider text-muted-foreground">
                        Short Bio
                    </label>
                    <textarea
                        id="bio"
                        className="flex min-h-[100px] w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
                        placeholder="Tell us a little about your reading journey..."
                    />
                </div>

                <div className="flex items-center justify-end gap-3 pt-4 border-t">
                    <Button asChild variant="ghost" type="button">
                        <Link href="/profile">Cancel</Link>
                    </Button>
                    <Button type="submit" className="gap-2 min-w-[140px]" disabled={isSaving}>
                        {isSaving ? (
                            <>
                                <div className="size-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                Saving...
                            </>
                        ) : (
                            <>
                                <Save className="size-4" />
                                Save Changes
                            </>
                        )}
                    </Button>
                </div>
            </form>
        </CardContent>
    );
}
