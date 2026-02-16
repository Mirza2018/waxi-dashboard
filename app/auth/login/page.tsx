'use client'

import React from "react"

import { useState } from 'react'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import Link from 'next/link'
import { Eye, EyeOff } from 'lucide-react'
import { useRouter } from "next/navigation"

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
const router = useRouter();
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    console.log('Login:', { email, password, rememberMe })
    router.push('/dashboard/overview')
  }

  return (
    <div className="min-h-screen bg-[var(--main-bg)] flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white p-8 border border-[var(--secondary-bg)] shadow-lg">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <h1 className="text-3xl font-bold text-[var(--highlight)]">WAXI</h1>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-[var(--highlight)] mb-2">Welcome back!</h2>
          <p className="text-sm text-[var(--secondary-text)]">
            Enter your details and login to your account.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email */}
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

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[var(--secondary-text)] mb-2">
              Password
            </label>
            <div className="relative">
              <Input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="bg-[var(--main-bg)] border-[var(--secondary-bg)] pr-10"
                placeholder="Enter Your Password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--secondary-text)]"
              >
                {showPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
          </div>

          {/* Remember Me */}
          <div className="flex items-center gap-2">
            <Checkbox
              id="remember"
              checked={rememberMe}
              onCheckedChange={(checked) => setRememberMe(checked as boolean)}
            />
            <label htmlFor="remember" className="text-sm text-[var(--secondary-text)] cursor-pointer">
              Remember me
            </label>
          </div>

          {/* Login Button */}
          <Button
            type="submit"
            className="w-full bg-[var(--highlight)] hover:bg-[var(--highlight)]/90 text-white font-semibold h-12"
          >
            Sign in
          </Button>
        </form>

        {/* Forgot Password Link */}
        <div className="mt-6 text-center">
          <Link
            href="/auth/forgot-password"
            className="text-sm text-[var(--highlight)] hover:underline"
          >
            Forgot the password?
          </Link>
        </div>
      </Card>
    </div>
  )
}
