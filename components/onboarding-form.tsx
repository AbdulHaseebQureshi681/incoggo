"use client"

import type React from "react"

import { useState, useCallback, useEffect } from "react"

interface OnboardingFormProps {
  onComplete: () => void
}

export default function OnboardingForm({ onComplete }: OnboardingFormProps) {
  const [formData, setFormData] = useState({
    name: "",
    username: "",
    bio: "",
  })

  const [isLoading, setIsLoading] = useState(false)

  // Generate random anonymous username like Reddit
  const generateRandomUsername = useCallback(() => {
    const adjectives = [
      "Happy",
      "Quick",
      "Silent",
      "Clever",
      "Brave",
      "Calm",
      "Bright",
      "Eager",
      "Gentle",
      "Lively",
      "Swift",
      "Proud",
      "Wise",
      "Kind",
      "Fresh",
    ]
    const nouns = [
      "Tiger",
      "Eagle",
      "Panda",
      "Dolphin",
      "Phoenix",
      "Dragon",
      "Wolf",
      "Falcon",
      "Owl",
      "Fox",
      "Lion",
      "Bear",
      "Stag",
      "Swan",
      "Lynx",
    ]

    const adjective = adjectives[Math.floor(Math.random() * adjectives.length)]
    const noun = nouns[Math.floor(Math.random() * nouns.length)]
    const number = Math.floor(Math.random() * 10000)

    const username = `${adjective}${noun}${number}`
    setFormData((prev) => ({ ...prev, username }))
  }, [])

  // Generate username on mount
  useEffect(() => {
    generateRandomUsername()
  }, [generateRandomUsername])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsLoading(true)

    // Simulate form submission
    setTimeout(() => {
      console.log("Profile created:", formData)
      setIsLoading(false)
      // onComplete()
    }, 1000)
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="mb-8 text-center">
        <h1 className="text-4xl font-bold text-foreground mb-2 text-balance">Create Your Profile</h1>
        <p className="text-muted-foreground text-base">Let's get you started with your community account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6 bg-card p-8 rounded-2xl border border-border shadow-sm">
        {/* Name Field */}
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-semibold text-foreground">
            Full Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 bg-background border border-input rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
        </div>

        {/* Username Field with Generate Button */}
        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <label htmlFor="username" className="block text-sm font-semibold text-foreground">
              Username
            </label>
            <button
              type="button"
              onClick={generateRandomUsername}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-primary/80 transition-colors"
            >
              ↻ Generate
            </button>
          </div>
          <input
            type="text"
            id="username"
            name="username"
            placeholder="Your anonymous username"
            value={formData.username}
            onChange={handleInputChange}
            required
            className="w-full px-4 py-3 bg-background border border-input rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
          />
          <p className="text-xs text-muted-foreground">Random anonymous username. Click "Generate" to get a new one.</p>
        </div>

        {/* Bio Field */}
        <div className="space-y-2">
          <label htmlFor="bio" className="block text-sm font-semibold text-foreground">
            Bio
          </label>
          <textarea
            id="bio"
            name="bio"
            placeholder="Tell us about yourself... (optional)"
            value={formData.bio}
            onChange={handleInputChange}
            rows={4}
            className="w-full px-4 py-3 bg-background border border-input rounded-lg text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none"
          />
          <p className="text-xs text-muted-foreground">{formData.bio.length}/300 characters</p>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={isLoading || !formData.name || !formData.username}
          className="w-full px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? "Creating Profile..." : "Complete Setup"}
        </button>

        <p className="text-xs text-center text-muted-foreground">
          By creating an account, you agree to our Terms of Service
        </p>
      </form>
    </div>
  )
}
