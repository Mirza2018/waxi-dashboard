'use client'

import React from "react"

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import Link from 'next/link'
import { Mail } from 'lucide-react'

export default function VerifyOTPPage() {
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [isResending, setIsResending] = useState(false)
  const [resendCount, setResendCount] = useState(0)

  const handleOTPChange = (index: number, value: string) => {
    if (value.length > 1) return // Only allow single digit
    const newOtp = [...otp]
    newOtp[index] = value
    setOtp(newOtp)

    // Auto-focus next input
    if (value && index < 5) {
      const nextInput = document.querySelector(
        `input[data-index="${index + 1}"]`
      ) as HTMLInputElement
      nextInput?.focus()
    }
  }

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>
  ) => {
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      const prevInput = document.querySelector(
        `input[data-index="${index - 1}"]`
      ) as HTMLInputElement
      prevInput?.focus()
    }
  }

  const handleResend = () => {
    setIsResending(true)
    setResendCount(resendCount + 1)
    // Simulate API call
    setTimeout(() => setIsResending(false), 2000)
  }

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault()
    const otpCode = otp.join('')
    console.log('Verifying OTP:', otpCode)
  }

  const isFilled = otp.every((digit) => digit !== '')

  return (
    <div className="min-h-screen bg-[var(--main-bg)] flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white p-8 border border-[var(--secondary-bg)] shadow-lg">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[var(--main-bg)] flex items-center justify-center">
            <Mail className="w-8 h-8 text-[var(--highlight)]" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-[var(--highlight)] mb-2">
            Check your email
          </h2>
          <p className="text-sm text-[var(--secondary-text)]">
            We sent a password reset link to
          </p>
          <p className="text-sm text-[var(--secondary-text)] font-medium">
            user......@example.com
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleVerify} className="space-y-6">
          {/* OTP Input */}
          <div>
            <div className="flex gap-2 justify-center">
              {otp.map((digit, index) => (
                <Input
                  key={index}
                  data-index={index}
                  type="number"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOTPChange(index, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(index, e)}
                  className="w-14 h-14 text-center bg-white border-2 border-[var(--secondary-bg)] focus:border-[var(--highlight)] focus:outline-none"
                  placeholder="0"
                />
              ))}
            </div>
          </div>

          {/* Verify Button */}
          <Button
            type="submit"
            disabled={!isFilled}
            className="w-full bg-[var(--highlight)] hover:bg-[var(--highlight)]/90 text-white font-semibold h-12 disabled:opacity-50"
          >
            Verify OTP
          </Button>
        </form>

        {/* Resend Code */}
        <div className="mt-6 text-center">
          <p className="text-sm text-[var(--secondary-text)] mb-3">
            Didn't receive the code?{' '}
            <button
              onClick={handleResend}
              disabled={isResending}
              className="text-[var(--highlight)] hover:underline disabled:opacity-50"
            >
              {isResending ? 'Resending...' : 'Resend'}
            </button>
          </p>

          {/* Back to Login */}
          <Link
            href="/auth/login"
            className="text-sm text-[var(--highlight)] hover:underline"
          >
            Back to Login
          </Link>
        </div>
      </Card>
    </div>
  )
}
