'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { LogOut, User as UserIcon } from "lucide-react"
import Link from "next/link"

const skillsData = [
  {
    category: "All Subjects",
    subtopics: ["Mathematics", "Physics", "Chemistry", "Biology"],
  },
  {
    category: "Arts",
    subtopics: ["Drawing", "Painting", "Sculpture", "Digital Art"],
  },
  {
    category: "Languages learning",
    subtopics: ["English", "Spanish", "French", "German"],
  },
  {
    category: "Education & Job fair tips",
    subtopics: ["Interview Skills", "Networking", "Portfolio Building"],
  },
  {
    category: "Resume building",
    subtopics: ["CV Writing", "Cover Letters", "LinkedIn Profile"],
  },
  {
    category: "Photo editing",
    subtopics: ["Photoshop", "Lightroom", "GIMP"],
  },
  {
    category: "Video editing",
    subtopics: ["Premiere Pro", "Final Cut Pro", "DaVinci Resolve"],
  },
  {
    category: "Competitive exams preparation",
    subtopics: ["SAT", "GRE", "GMAT", "Civil Services"],
  },
]

export default function SkillsPage() {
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
        <div className="mx-auto max-w-4xl">
          <h1 className="mb-6 font-headline text-3xl font-bold tracking-tighter md:text-4xl">
            Find What You Need
          </h1>
          <Accordion type="single" collapsible className="w-full">
            {skillsData.map(skill => (
              <AccordionItem value={skill.category} key={skill.category}>
                <AccordionTrigger className="font-headline text-lg">
                  {skill.category}
                </AccordionTrigger>
                <AccordionContent>
                  <div className="grid grid-cols-1 gap-4 pt-2 sm:grid-cols-2 md:grid-cols-3">
                    {skill.subtopics.map(subtopic => (
                      <Card key={subtopic}>
                        <CardContent className="flex flex-col items-center justify-center p-4 text-center">
                          <h4 className="font-body text-base font-semibold">
                            {subtopic}
                          </h4>
                          <Button className="mt-4 w-full font-bold">
                            Submit
                          </Button>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </main>
    </div>
  )
}
