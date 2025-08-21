
'use client'

import { LogOut, User as UserIcon } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"

export default function GIQuestionsPage() {
  const router = useRouter()
  const { toast } = useToast()

  const handleQuit = () => {
    router.push("/home")
  }

  const handleSubmit = () => {
    toast({
      title: "Answer Submitted",
      description: "Your answer has been submitted successfully.",
    })
  }

  return (
    <div className="flex min-h-screen w-full flex-col bg-background">
      <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
        <Link href="/home" className="font-headline text-xl font-bold text-primary">
          Swap Hub
        </Link>
        <div className="flex items-center gap-4">
          <Link href="/">
            <Button variant="ghost">
              <LogOut className="mr-2 h-4 w-4" />
              Logout
            </Button>
          </Link>
          <Button variant="outline" size="icon" className="h-9 w-9 rounded-full">
            <UserIcon className="h-5 w-5" />
            <span className="sr-only">Toggle user menu</span>
          </Button>
        </div>
      </header>
      <main className="flex-1 p-4 sm:p-6 flex items-center justify-center">
        <div className="w-full max-w-2xl">
            <Card className="shadow-2xl">
              <CardHeader>
                <CardTitle className="font-headline text-2xl tracking-tight">General Interview Question</CardTitle>
                <CardDescription>Read the question carefully and provide your answer below.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <p className="font-body text-lg font-semibold leading-relaxed">
                  "Tell me about a time you had to work with a difficult team member. How did you handle the situation?"
                </p>
                <Textarea
                  placeholder="Type your answer here..."
                  className="min-h-[150px] text-base"
                />
              </CardContent>
              <CardFooter className="flex justify-end gap-4">
                <Button variant="outline" className="font-bold" onClick={handleQuit}>
                  Quit
                </Button>
                <Button className="font-bold" onClick={handleSubmit}>
                  Submit
                </Button>
              </CardFooter>
            </Card>
        </div>
      </main>
    </div>
  )
}
