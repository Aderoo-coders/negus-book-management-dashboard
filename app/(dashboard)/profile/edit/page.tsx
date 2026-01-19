import { auth } from "@/auth";
import { redirect } from "next/navigation";
import Link from "next/link";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { User, Camera, ChevronLeft } from "lucide-react";
import { EditProfileForm } from "./EditProfileForm";

export default async function EditProfilePage() {
    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    const { user } = session;

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div className="flex items-center gap-4">
                <Button asChild variant="ghost" size="icon" className="rounded-full">
                    <Link href="/profile">
                        <ChevronLeft className="size-5" />
                    </Link>
                </Button>
                <div>
                    <h1 className="text-3xl font-bold tracking-tight">Edit Profile</h1>
                    <p className="text-muted-foreground">Update your personal information and profile picture.</p>
                </div>
            </div>

            <Card className="border-none shadow-xl">
                <div className="p-6 pb-0">
                    <CardTitle>Profile Details</CardTitle>
                    <CardDescription>This information will be displayed on your public profile.</CardDescription>
                </div>

                {/* Avatar Upload Selection (Static for now) */}
                <div className="px-6 pt-8">
                    <div className="flex flex-col items-center sm:flex-row gap-6 pb-6 border-b">
                        <div className="relative group">
                            <div className="size-24 rounded-full border-4 border-muted overflow-hidden bg-muted flex items-center justify-center shadow-inner">
                                {user.image ? (
                                    <img src={user.image} alt={user.name || "User"} className="size-full object-cover" />
                                ) : (
                                    <User className="size-12 text-muted-foreground" />
                                )}
                            </div>
                            <button className="absolute bottom-0 right-0 p-2 bg-primary text-primary-foreground rounded-full shadow-lg hover:scale-110 transition-transform">
                                <Camera className="size-4" />
                            </button>
                        </div>
                        <div className="space-y-1 text-center sm:text-left">
                            <h3 className="font-semibold text-lg">Profile Picture</h3>
                            <p className="text-sm text-muted-foreground max-w-[240px]">
                                Click the camera icon to upload a new photo. PNG or JPG, max 2MB.
                            </p>
                        </div>
                    </div>
                </div>

                <EditProfileForm user={user} />
            </Card>

            <Card className="border-destructive/20 bg-destructive/5">
                <CardHeader>
                    <CardTitle className="text-destructive">Danger Zone</CardTitle>
                    <CardDescription>Permanently delete your account and all your data.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Button variant="destructive" className="w-full sm:w-auto">
                        Delete Account
                    </Button>
                </CardContent>
            </Card>
        </div>
    );
}
