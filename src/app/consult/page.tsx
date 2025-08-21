'use client'

import { LogOut, User as UserIcon, MessageSquare, Phone, Video } from "lucide-react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useToast } from "@/hooks/use-toast"

export default function ConsultPage() {
  const { toast } = useToast()

  const handleConsultationClick = (type: string) => {
    toast({
      title: "Feature not available",
      description: `${type} consultation is not implemented yet.`,
      variant: "destructive",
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
      <main className="flex-1 p-4 sm:p-6">
        <div className="mx-auto max-w-2xl text-center">
          <h1 className="mb-6 font-headline text-3xl font-bold tracking-tighter md:text-4xl">
            Choose Your Consultation Method
          </h1>
          <p className="mb-8 text-lg text-muted-foreground">
            Connect with an expert through your preferred channel.
          </p>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              <CardHeader>
                <CardTitle className="flex flex-col items-center gap-4">
                  <MessageSquare className="h-12 w-12 text-accent" />
                  <span className="font-headline">Chat</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">Start a text-based conversation.</p>
                <Button className="w-full font-bold" onClick={() => handleConsultationClick("Chat")}>Start Chat</Button>
              </CardContent>
            </Card>
            <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              <CardHeader>
                <CardTitle className="flex flex-col items-center gap-4">
                  <Phone className="h-12 w-12 text-accent" />
                   <span className="font-headline">Audio Call</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">Have a voice conversation.</p>
                <Button className="w-full font-bold" onClick={() => handleConsultationClick("Audio")}>Start Call</Button>
              </CardContent>
            </Card>
            <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
              <CardHeader>
                <CardTitle className="flex flex-col items-center gap-4">
                  <Video className="h-12 w-12 text-accent" />
                   <span className="font-headline">Video Call</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="mb-4 text-muted-foreground">Connect face-to-face.</p>
                <Button className="w-full font-bold" onClick={() => handleConsultationClick("Video")}>Start Video</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  )
}
