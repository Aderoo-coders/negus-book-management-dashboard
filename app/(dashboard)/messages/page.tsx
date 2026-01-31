"use client";

import { useState } from "react";
import { MessageSquare, Search, Send, User, MoreVertical, Edit } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MOCK_CONVERSATIONS = [
    { id: 1, name: "Alexander Graham", message: "Hey, did you finish that book?", time: "2m ago", unread: true, image: null },
    { id: 2, name: "Sarah Collins", message: "The new sci-fi arrivals are amazing!", time: "1h ago", unread: false, image: null },
    { id: 3, name: "Book Club HQ", message: "Meeting rescheduled to 6 PM tomorrow.", time: "3h ago", unread: true, image: null },
    { id: 4, name: "Michael Reed", message: "I have a copy of Dune if you want it.", time: "Yesterday", unread: false, image: null },
    { id: 5, name: "Emily Watson", message: "Thanks for the recommendation!", time: "Jan 28", unread: false, image: null },
];

export default function MessagesPage() {
    const [selectedChat, setSelectedChat] = useState(MOCK_CONVERSATIONS[0]);

    return (
        <div className="h-[calc(100vh-160px)] flex flex-col gap-6 animate-in fade-in duration-500">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight text-primary">Messages</h2>
                    <p className="text-muted-foreground">Chat with fellow readers and book clubs.</p>
                </div>
                <Button className="gap-2 rounded-xl">
                    <Edit className="size-4" /> New Message
                </Button>
            </div>

            <Card className="flex-1 flex overflow-hidden border-primary/10 shadow-xl bg-card/50 backdrop-blur-md rounded-3xl border-2">
                {/* Conversations List */}
                <div className="w-full md:w-80 border-r border-primary/5 flex flex-col">
                    <div className="p-4 border-b border-primary/5">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
                            <Input placeholder="Search chats..." className="pl-10 bg-background/50 border-primary/5 rounded-xl h-10" />
                        </div>
                    </div>
                    <div className="flex-1 overflow-y-auto">
                        {MOCK_CONVERSATIONS.map((chat) => (
                            <button
                                key={chat.id}
                                onClick={() => setSelectedChat(chat)}
                                className={cn(
                                    "w-full p-4 flex items-center gap-3 transition-all hover:bg-primary/5 relative",
                                    selectedChat.id === chat.id ? "bg-primary/10" : ""
                                )}
                            >
                                {selectedChat.id === chat.id && (
                                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-primary rounded-r-full" />
                                )}
                                <div className="size-12 rounded-2xl bg-muted flex items-center justify-center shrink-0 border border-primary/10 overflow-hidden shadow-sm">
                                    <User className="size-6 text-muted-foreground" />
                                </div>
                                <div className="flex-1 text-left min-w-0">
                                    <div className="flex justify-between items-baseline mb-1">
                                        <span className="font-bold text-sm truncate">{chat.name}</span>
                                        <span className="text-[10px] text-muted-foreground">{chat.time}</span>
                                    </div>
                                    <p className={cn(
                                        "text-xs truncate",
                                        chat.unread ? "text-foreground font-bold" : "text-muted-foreground"
                                    )}>
                                        {chat.message}
                                    </p>
                                </div>
                                {chat.unread && (
                                    <div className="size-2 rounded-full bg-primary" />
                                )}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Chat Area */}
                <div className="hidden md:flex flex-1 flex-col bg-background/30 backdrop-blur-sm">
                    {/* Chat Header */}
                    <div className="p-4 border-b border-primary/5 flex items-center justify-between bg-card/30">
                        <div className="flex items-center gap-3">
                            <div className="size-10 rounded-2xl bg-primary/10 flex items-center justify-center border border-primary/5">
                                <User className="size-5 text-primary" />
                            </div>
                            <div>
                                <h3 className="font-bold text-sm">{selectedChat.name}</h3>
                                <p className="text-[10px] text-green-500 font-medium tracking-wide uppercase">Online</p>
                            </div>
                        </div>
                        <Button variant="ghost" size="icon" className="rounded-xl">
                            <MoreVertical className="size-5" />
                        </Button>
                    </div>

                    {/* Messages Scroll Area */}
                    <div className="flex-1 overflow-y-auto p-6 space-y-4 flex flex-col">
                        <div className="self-start max-w-[80%] rounded-2xl rounded-tl-none p-4 bg-muted/50 border border-primary/5 text-sm shadow-sm">
                            Hey! Have you seen the latest arrivals in the Science Fiction section?
                        </div>
                        <div className="self-end max-w-[80%] rounded-2xl rounded-tr-none p-4 bg-primary text-primary-foreground text-sm shadow-lg shadow-primary/20">
                            I just finished Project Hail Mary, and it was incredible!
                        </div>
                        <div className="self-start max-w-[80%] rounded-2xl rounded-tl-none p-4 bg-muted/50 border border-primary/5 text-sm shadow-sm">
                            {selectedChat.message}
                        </div>
                    </div>

                    {/* Chat Input */}
                    <div className="p-4 border-t border-primary/5 bg-card/30">
                        <div className="flex items-center gap-2 bg-background/50 p-2 rounded-2xl border border-primary/5 pr-4">
                            <Input
                                placeholder="Type your message..."
                                className="border-none focus-visible:ring-0 bg-transparent h-10"
                            />
                            <Button size="icon" className="size-10 rounded-xl shrink-0 shadow-lg shadow-primary/20">
                                <Send className="size-4" />
                            </Button>
                        </div>
                    </div>
                </div>
            </Card>
        </div>
    );
}
