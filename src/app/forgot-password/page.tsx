'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { useForm } from "react-hook-form"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardFooter, CardHeader } from "@/components/ui/card"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Input } from "@/components/ui/input"
import { useToast } from "@/hooks/use-toast"

const emailSchema = z.object({ email: z.string().email("Invalid email address") })
const otpSchema = z.object({ otp: z.string().length(6, "OTP must be 6 digits") })
const passwordSchema = z.object({
  newPassword: z.string().min(8, "Password must be at least 8 characters"),
  confirmPassword: z.string(),
}).refine(data => data.newPassword === data.confirmPassword, {
  message: "Passwords do not match",
  path: ["confirmPassword"],
})

type Step = "email" | "otp" | "password"

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<Step>("email")
  const [email, setEmail] = useState("")
  const router = useRouter()
  const { toast } = useToast()

  const emailForm = useForm<z.infer<typeof emailSchema>>({
    resolver: zodResolver(emailSchema),
    defaultValues: { email: "" },
  })

  const otpForm = useForm<z.infer<typeof otpSchema>>({
    resolver: zodResolver(otpSchema),
    defaultValues: { otp: "" },
  })
  
  const passwordForm = useForm<z.infer<typeof passwordSchema>>({
    resolver: zodResolver(passwordSchema),
    defaultValues: { newPassword: "", confirmPassword: "" },
  })

  const handleEmailSubmit = (values: z.infer<typeof emailSchema>) => {
    setEmail(values.email)
    console.log("OTP requested for:", values.email)
    toast({ title: "OTP Sent", description: "An OTP has been sent to your email. (Hint: use 123456)" })
    setStep("otp")
  }

  const handleOtpSubmit = (values: z.infer<typeof otpSchema>) => {
    console.log("OTP submitted:", values.otp)
    if(values.otp === "123456") {
      toast({ title: "OTP Verified", description: "You can now set a new password." })
      setStep("password")
    } else {
      toast({ title: "Invalid OTP", description: "The OTP you entered is incorrect.", variant: "destructive" })
    }
  }

  const handlePasswordSubmit = (values: z.infer<typeof passwordSchema>) => {
    console.log("New password set for:", email)
    toast({ title: "Password Reset Successful", description: "You can now sign in with your new password." })
    router.push("/")
  }
  
  const renderStep = () => {
    switch (step) {
      case "email":
        return (
          <Form {...emailForm}>
            <form onSubmit={emailForm.handleSubmit(handleEmailSubmit)} className="space-y-6">
              <FormField control={emailForm.control} name="email" render={({ field }) => (
                <FormItem><FormLabel>Email</FormLabel><FormControl><Input type="email" placeholder="you@example.com" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" className="w-full font-bold">Get OTP</Button>
            </form>
          </Form>
        )
      case "otp":
        return (
          <Form {...otpForm}>
            <form onSubmit={otpForm.handleSubmit(handleOtpSubmit)} className="space-y-6">
              <FormField control={otpForm.control} name="otp" render={({ field }) => (
                <FormItem><FormLabel>OTP</FormLabel><FormControl><Input placeholder="Enter 6-digit OTP" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" className="w-full font-bold">Verify OTP</Button>
            </form>
          </Form>
        )
      case "password":
        return (
          <Form {...passwordForm}>
            <form onSubmit={passwordForm.handleSubmit(handlePasswordSubmit)} className="space-y-4">
              <FormField control={passwordForm.control} name="newPassword" render={({ field }) => (
                <FormItem><FormLabel>New Password</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <FormField control={passwordForm.control} name="confirmPassword" render={({ field }) => (
                <FormItem><FormLabel>Confirm New Password</FormLabel><FormControl><Input type="password" placeholder="••••••••" {...field} /></FormControl><FormMessage /></FormItem>
              )} />
              <Button type="submit" className="w-full font-bold">Submit</Button>
            </form>
          </Form>
        )
    }
  }

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-background p-4">
      <Card className="w-full max-w-sm shadow-xl">
        <CardHeader className="text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tight text-primary">Forgot Password</h1>
          <CardDescription>
            {step === 'email' && 'Enter your email to receive an OTP.'}
            {step === 'otp' && `Enter the OTP sent to ${email}.`}
            {step === 'password' && 'Set your new password.'}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {renderStep()}
        </CardContent>
        <CardFooter className="flex justify-center">
          <Link href="/" className="text-sm font-semibold text-primary hover:underline">
            Back to Sign In
          </Link>
        </CardFooter>
      </Card>
    </main>
  )
}
