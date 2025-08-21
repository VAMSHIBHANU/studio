"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Bell,
  HelpCircle,
  Lightbulb,
  MessageCircle,
  User,
} from "lucide-react";
import Link from "next/link";

function HomeComponent() {
  const searchParams = useSearchParams();
  const username = searchParams.get("username");

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <Link
          href="#"
          className="font-headline text-xl font-bold text-primary"
          prefetch={false}
        >
          Swap Hub
        </Link>
        <div className="flex items-center gap-4">
          <Button variant="ghost">
            <Bell className="mr-2 h-4 w-4" />
            Notifications
          </Button>
          <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
            <User className="h-5 w-5" />
            <span className="sr-only">Toggle user menu</span>
          </Button>
        </div>
      </header>
      <main className="flex flex-1 items-center justify-center p-4 sm:p-6">
        <div className="mx-auto w-full max-w-4xl">
          <div className="mb-8 text-center">
            <h1 className="font-headline text-4xl font-bold tracking-tighter text-primary md:text-5xl">
              Welcome to Swap Hub, {username || "User"}!
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              What would you like to do today?
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <Link href="/skills">
              <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <Lightbulb className="h-8 w-8 text-accent" />
                    <span className="font-headline">What do you want</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Explore skills and knowledge to swap.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/consult">
              <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <MessageCircle className="h-8 w-8 text-accent" />
                    <span className="font-headline">Consult</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Connect with experts for guidance.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>

            <Link href="/gi-questions">
              <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl md:col-span-2">
                <CardHeader>
                  <CardTitle className="flex items-center gap-3">
                    <HelpCircle className="h-8 w-8 text-accent" />
                    <span className="font-headline">GI Questions</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>
                    Practice for interviews and exams.
                  </CardDescription>
                </CardContent>
              </Card>
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <HomeComponent />
    </Suspense>
  );
}
