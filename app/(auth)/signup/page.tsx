"use client";

import { useTransition, useState, Suspense } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Book, Loader2 } from "lucide-react";
import { signUp, googleLogin } from "../../actions/auth";
import { useSearchParams } from "next/navigation";

function SignupContent() {
    const [isPending, startTransition] = useTransition();
    const searchParams = useSearchParams();
    const urlError = searchParams.get("error");
    const [error, setError] = useState<string | null>(urlError ? "Authentication failed" : null);

    const handleSubmit = async (formData: FormData) => {
        setError(null);
        startTransition(async () => {
            const result = await signUp(formData);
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
                    <h2 className="text-3xl font-bold tracking-tight">Create an account</h2>
                    <p className="mt-2 text-sm text-muted-foreground">Start managing your personal book collection</p>
                </div>

                <form action={handleSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <label className="text-sm font-medium">Full Name</label>
                        <Input
                            name="name"
                            placeholder="John Doe"
                            required
                            className="bg-background"
                        />
                    </div>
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
                        <label className="text-sm font-medium">Password</label>
                        <Input
                            name="password"
                            type="password"
                            required
                            placeholder="at least 6 characters"
                            className="bg-background"
                            minLength={6}
                        />
                    </div>

                    {error && (
                        <div className="p-3 rounded-md bg-destructive/10 text-destructive text-sm font-medium">
                            {error}
                        </div>
                    )}

                    <Button type="submit" className="w-full" size="lg" disabled={isPending}>
                        {isPending ? <Loader2 className="animate-spin" /> : "Create Account"}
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
                    <span className="text-muted-foreground">Already have an account? </span>
                    <Link href="/login" className="text-primary hover:underline font-medium">
                        Log in
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default function SignupPage() {
    return (
        <Suspense fallback={<div className="flex min-h-screen items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>}>
            <SignupContent />
        </Suspense>
    );
}
