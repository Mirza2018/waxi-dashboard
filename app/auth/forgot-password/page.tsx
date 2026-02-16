'use client'

import React from "react"

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { Mail } from 'lucide-react'

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="min-h-screen bg-[var(--main-bg)] flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white p-8 border border-[var(--secondary-bg)] shadow-lg">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[var(--main-bg)] flex items-center justify-center">
            <Mail className="w-8 h-8 text-[var(--highlight)]" />
          </div>
        </div>

        {!submitted ? (
          <>
            {/* Title */}
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-[var(--highlight)] mb-2">
                Forgot Password?
              </h2>
              <p className="text-sm text-[var(--secondary-text)]">
                No Worries, we'll send you reset instruction
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[var(--secondary-text)] mb-2">
                  Email
                </label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="bg-[var(--main-bg)] border-[var(--secondary-bg)]"
                  placeholder="Enter Your Mail"
                  required
                />
              </div>

              <Button
                type="submit"
                className="w-full bg-[var(--highlight)] hover:bg-[var(--highlight)]/90 text-white font-semibold h-12"
              >
                Reset Password
              </Button>
            </form>

            {/* Back to Login */}
            <div className="mt-6 text-center">
              <Link
                href="/auth/login"
                className="text-sm text-[var(--highlight)] hover:underline"
              >
                Back to Login
              </Link>
            </div>
          </>
        ) : (
          <>
            {/* Success Message */}
            <div className="text-center">
              <h2 className="text-2xl font-bold text-[var(--highlight)] mb-3">
                Check your email
              </h2>
              <p className="text-sm text-[var(--secondary-text)] mb-6">
                We sent a password reset link to {email}
              </p>

              <Button
                onClick={() => window.location.href = '/auth/login'}
                className="w-full bg-[var(--highlight)] hover:bg-[var(--highlight)]/90 text-white font-semibold h-12"
              >
                Back to Login
              </Button>

              <div className="mt-4">
                <button
                  onClick={() => {
                    setEmail('')
                    setSubmitted(false)
                  }}
                  className="text-sm text-[var(--highlight)] hover:underline"
                >
                  Didn't receive the email? Try again
                </button>
              </div>
            </div>
          </>
        )}
      </Card>
    </div>
  )
}
