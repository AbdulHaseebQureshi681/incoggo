"use client"

import { useState } from "react"
import OnboardingForm from "@/components/onboarding-form"

export default function Home() {
  const [completed, setCompleted] = useState(false)

  if (completed) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold text-foreground mb-4">Welcome! 🎉</h1>
          <p className="text-muted-foreground text-lg mb-6">
            Your profile has been created successfully. You're all set to explore!
          </p>
          <button
            onClick={() => setCompleted(false)}
            className="px-6 py-2 bg-primary text-primary-foreground rounded-full hover:bg-primary/90 transition-colors"
          >
            Start Over
          </button>
        </div>
      </div>
    )
  }

  return (
    <main className="min-h-screen bg-background flex items-center justify-center p-4">
      <OnboardingForm onComplete={() => setCompleted(true)} />
    </main>
  )
}
