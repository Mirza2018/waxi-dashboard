"use client";

import React from "react";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Mail } from "lucide-react";

import { useState, useRef, useEffect } from "react";

import {
  useUserResendVerifyOTPMutation,
  useUserVerifyOTPMutation,
} from "@/redux/api/authApi";
import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp";

import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/redux/store";
import { jwtDecode } from "jwt-decode";
import { toast } from "sonner";
import { clearAuth, setAccessToken } from "@/redux/slices/authSlice";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function VerifyOTPPage() {
  const [isResending, setIsResending] = useState(false);
  // const [resendCount, setResendCount] = useState(0);

  const [otpVarify] = useUserVerifyOTPMutation();
  const [resendOtp] = useUserResendVerifyOTPMutation();
  const dispatch = useDispatch();
  const router = useRouter();
  const [otp, setOtp] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [email, setEmail] = useState("admin......@example.com");
  const token = useSelector((state: RootState) => state.auth.accessToken);
  const decodeToken: any = jwtDecode(token as string);


  useEffect(() => {
    setEmail(decodeToken.email);
  }, [token]);


  const handleOTPChange = (value: string) => {
    setOtp(value);
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.querySelector(
        `input[data-index="${index - 1}"]`,
      ) as HTMLInputElement;
      prevInput?.focus();
    }
  };
  const handleResend = async () => {
    setIsResending(true);
    setTimeout(() => setIsResending(false), 2000);
    const toastId = toast.loading("OTP is sending..");
    try {
      const res = await resendOtp({}).unwrap();
      toast.success(res?.message || "OTP is send to you Email please check", {
        id: toastId,
        duration: 2000,
      });
    } catch (error: any) {
      toast.error(
        error?.data?.message ||
          error?.error ||
          "An error occurred during resend otp",
        {
          id: toastId,
          duration: 2000,
        },
      );
    }
  };

  // const handleResend1 = () => {
  //   setIsResending(true);
  //   // setResendCount(resendCount + 1);
  //   // Simulate API call
  //   setTimeout(() => setIsResending(false), 2000);
  // };

  // const handleVerify = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   const otpCode = otp.join("");
  //   console.log("Verifying OTP:", otpCode);
  // };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const toastId = toast.loading("OTP is Verifying..");

    const otpData = {
      otp: otp,
    };

    try {
      const res = await otpVarify(otpData).unwrap();
      dispatch(clearAuth());
      dispatch(setAccessToken(res?.data));
      toast.success(res?.message || "OTP verify successful", {
        id: toastId,
        duration: 2000,
      });

      router.push("/auth/reset-password");
    } catch (error: any) {
      toast.error(
        error?.data?.message ||
          error?.error ||
          "An error occurred during Login",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setIsLoading(false);
    }
  };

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
            {email}
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleVerify} className="space-y-6">
          {/* OTP Input */}
          <div className="flex justify-center gap-3">
            <InputOTP
              value={otp}
              maxLength={6}
              onChange={(e) => handleOTPChange(e)}
            >
              <InputOTPGroup
                className={cn(" text-center text-xl font-semibold  rounded-lg")}
              >
                <InputOTPSlot
                  className="w-12 h-12 text-xl font-semibold text-center border border-[#140202]   focus:border-blue-700"
                  index={0}
                />
                <InputOTPSlot
                  className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]   focus:border-blue-700"
                  index={1}
                />
                <InputOTPSlot
                  className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]   focus:border-blue-700"
                  index={2}
                />
                <InputOTPSlot
                  className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]   focus:border-blue-700"
                  index={3}
                />
                <InputOTPSlot
                  className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]  focus:border-blue-700"
                  index={4}
                />
                <InputOTPSlot
                  className="w-12 h-12 text-xl font-semibold text-center border-r border-[#140202]   focus:border-blue-700"
                  index={5}
                />
              </InputOTPGroup>
            </InputOTP>
          </div>

          {/* Verify Button */}
          <Button
            type="submit"
            disabled={isLoading || otp.length !== 6}
            className="w-full bg-[var(--highlight)] hover:bg-[var(--highlight)]/90 text-white font-semibold h-12 disabled:opacity-50"
          >
            {isLoading ? "Verifying..." : "Verify OTP"}
          </Button>
        </form>

        {/* Resend Code */}
        <div className="mt-6 text-center">
          <p className="text-sm text-[var(--secondary-text)] mb-3">
            Didn't receive the code?{" "}
            <button
              onClick={handleResend}
              disabled={isResending}
              className="text-[var(--highlight)] hover:underline disabled:opacity-50"
            >
              {isResending ? "Resending..." : "Resend"}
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
  );
}
