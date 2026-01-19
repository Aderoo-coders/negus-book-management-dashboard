"use client";

import { useTransition, useState, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Book, Loader2 } from "lucide-react";
import { login, googleLogin } from "../../actions/auth";
import { useSearchParams } from "next/navigation";

function LoginContent() {
    const [isPending, startTransition] = useTransition();
    const searchParams = useSearchParams();
    const urlError = searchParams.get("error");
    const [error, setError] = useState<string | null>(urlError ? "Authentication failed" : null);

    const handleSubmit = async (formData: FormData) => {
        setError(null);
        startTransition(async () => {
            const result = await login(formData);
            if (result?.error) {
                setError(result.error);
            }
        });
    };

    return (
        <div className="flex min-h-screen w-full items-center justify-center bg-muted/40 p-4">
            <div className="w-full max-w-md space-y-8 p-8 bg-card rounded-xl shadow-2xl border border-primary/10">
                <div className="flex flex-col items-center justify-center text-center">
                    <div className="p-3 rounded-full bg-primary/10 mb-4 text-primary">
                        <Book className="h-10 w-10" />
                    </div>
                    <h2 className="text-3xl font-bold tracking-tight">Welcome back</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Sign in to your private library</p>
                </div>

                <form action={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <Input
                            name="email"
                            type="email"
                            placeholder="name@example.com"
                            required
                            className="bg-background"
                        />
                    </div>
                    <div className="space-y-2">
                        <div className="flex items-center justify-between">
                            <label className="text-sm font-medium">Password</label>
                        </div>
                        <Input
                            name="password"
                            type="password"
                            required
                            placeholder="••••••••"
                            className="bg-background"
                        />
                    </div>

                    {error && (
                        <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full" size="lg" disabled={isPending}>
                        {isPending ? <Loader2 className="animate-spin" /> : "Sign In"}
                    </Button>
                </form>

                <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-card px-2 text-muted-foreground">Or continue with</span>
                    </div>
                </div>

                {/* Google signup button */}
                <Button
                    variant="outline"
                    type="button"
                    className="w-full"
                    disabled={isPending}
                    onClick={() => {
                        startTransition(() => {
                            googleLogin();
                        });
                    }}
                >
                    <svg className="mr-2 h-4 w-4" />
                    Google
                </Button>



                <div className="text-center text-sm">
                    <span className="text-muted-foreground">Don't have an account? </span>
                    <Link href="/signup" className="text-primary hover:underline font-medium">
                        Sign up
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>}>
            <LoginContent />
        </Suspense>
    );
}
