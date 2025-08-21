'use client'

import { Bell, BrainCircuit, HelpCircle, LogOut, MessageSquare, User as UserIcon } from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

export default function HomePage() {
  const searchParams = useSearchParams()
  const username = searchParams.get('username') || 'User'

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <div className="flex items-center gap-4">
            <Link href="/home" className="font-headline text-xl font-bold text-primary">Swap Hub</Link>
        </div>
        <div className="flex items-center gap-4">
          <h2 className="hidden text-lg font-semibold md:block">
            Welcome, <span className="font-bold text-primary">{username}</span>!
          </h2>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
                <UserIcon className="h-5 w-5" />
                <span className="sr-only">Toggle user menu</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>My Account</DropdownMenuLabel>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <UserIcon className="mr-2 h-4 w-4" />
                <span>Profile</span>
              </DropdownMenuItem>
              <DropdownMenuItem>
                <Bell className="mr-2 h-4 w-4" />
                <span>Notifications</span>
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <Link href="/">
                <DropdownMenuItem>
                  <LogOut className="mr-2 h-4 w-4" />
                  <span>Logout</span>
                </DropdownMenuItem>
              </Link>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center gap-8 p-4 text-center sm:p-8">
        <div className="space-y-2">
            <h1 className="font-headline text-3xl font-bold tracking-tighter md:text-5xl">
                What would you like to do today?
            </h1>
             <p className="text-lg text-muted-foreground md:hidden">
                Welcome, <span className="font-bold text-primary">{username}</span>!
            </p>
        </div>

        <div className="grid w-full max-w-6xl grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <CardContent className="flex flex-col items-center justify-center gap-2 p-6">
              <HelpCircle className="h-12 w-12 text-accent" />
              <h3 className="font-headline text-xl font-semibold">What do you want</h3>
              <p className="text-muted-foreground">Find skills or knowledge you're looking for.</p>
              <Link href="/skills" className="mt-4 w-full">
                <Button className="w-full font-bold">Explore</Button>
              </Link>
            </CardContent>
          </Card>
          <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <CardContent className="flex flex-col items-center justify-center gap-2 p-6">
              <Bell className="h-12 w-12 text-accent" />
              <h3 className="font-headline text-xl font-semibold">Notifications</h3>
              <p className="text-muted-foreground">Check your latest updates and requests.</p>
              <Button className="mt-4 w-full font-bold">View Updates</Button>
            </CardContent>
          </Card>
          <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <CardContent className="flex flex-col items-center justify-center gap-2 p-6">
              <MessageSquare className="h-12 w-12 text-accent" />
              <h3 className="font-headline text-xl font-semibold">Consult</h3>
              <p className="text-muted-foreground">Connect with experts for a consultation.</p>
              <Link href="/consult" className="mt-4 w-full">
                <Button className="w-full font-bold">Consult Now</Button>
              </Link>
            </CardContent>
          </Card>
          <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <CardContent className="flex flex-col items-center justify-center gap-2 p-6">
              <BrainCircuit className="h-12 w-12 text-accent" />
              <h3 className="font-headline text-xl font-semibold">GI Questions</h3>
              <p className="text-muted-foreground">Practice for interviews and exams.</p>
              <Button className="mt-4 w-full font-bold">Start Practice</Button>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  )
}
