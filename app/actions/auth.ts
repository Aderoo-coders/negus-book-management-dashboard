"use server";

import { db } from "@/lib/db";
import { users } from "@/lib/db/schema";
import { eq } from "drizzle-orm";
import bcrypt from "bcryptjs";
import { signIn } from "@/auth";
import { AuthError } from "next-auth";

export async function signUp(formData: FormData) {
    const name = formData.get("name");
    const email = formData.get("email");
    const password = formData.get("password");

    if (!name || !email || !password) {
        return { error: "All fields are required" };
    }

    const existingUser = await db.query.users.findFirst({
        where: eq(users.email, String(email)),
    });

    if (existingUser) {
        return { error: "Email already exists" };
    }

    const hashedPassword = await bcrypt.hash(String(password), 10);

    await db.insert(users).values({
        name: String(name),
        email: String(email),
        password: hashedPassword,
    });

    await signIn("credentials", {
        email: String(email),
        password: String(password),
        redirectTo: "/",
    });
}

export async function login(formData: FormData) {
    const email = formData.get("email");
    const password = formData.get("password");

    // 🚨 guard
    if (!email || !password) return null;

    try {
        await signIn("credentials", {
            email: String(email),
            password: String(password),
            redirectTo: "/",
        });
    } catch (error) {
        if (error instanceof AuthError) {
            if (error.type === "CredentialsSignin") {
                return { error: "Invalid credentials" };
            }
            return { error: "Authentication failed" };
        }
        throw error;
    }
}

export async function googleLogin() {
    await signIn("google", { redirectTo: "/" });
}
