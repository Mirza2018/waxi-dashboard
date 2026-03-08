"use client";

import React from "react";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Mail } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { toast } from "sonner";
import { clearAuth, setAccessToken } from "@/redux/slices/authSlice";
import { useDispatch, useSelector } from "react-redux";
import { useUserForgotPasswordMutation } from "@/redux/api/authApi";
import { RootState } from "@/redux/store";
import { jwtDecode } from "jwt-decode";
import { useRouter } from "next/navigation";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const [forgotPassword] = useUserForgotPasswordMutation();
  const router = useRouter();
  const dispatch = useDispatch();
  const token = useSelector((state: RootState) => state.auth.accessToken);
  const [isLoading, setIsLoading] = useState(false);

  // const handleSubmit = (e: React.FormEvent) => {
  //   e.preventDefault();
  //   setSubmitted(true);
  // };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const data = {
      email,
    };
    // setIsLoading(true);
    const toastId = toast.loading("OTP is sending..");
    try {
      const res = await forgotPassword(data).unwrap();

      dispatch(clearAuth());
      dispatch(setAccessToken(res?.data?.forgetToken));
      toast.success(res?.message || "OTP is send to you Email please check", {
        id: toastId,
        duration: 2000,
      });
      router.push("/auth/verify-otp");
      // setIsLoading(false);
    } catch (error: any) {
      if (error?.data?.message === "otp-exist. Check your email.") {
        if (!token || typeof token !== "string") {
          toast.error("Please wait two minutes and try again.", {
            id: toastId,
            duration: 2000,
          });
          return;
        }

        let decodedToken: any;

        try {
          decodedToken = jwtDecode(token);
        } catch {
          toast.error("Invalid token. Please try again.", {
            id: toastId,
            duration: 2000,
          });
          return;
        }

        if (decodedToken?.email === data.email) {
          toast.success("OTP is sent to your email. Please check.", {
            id: toastId,
            duration: 2000,
          });

          router.push("/auth/verify-otp");
        } else {
          toast.error("Please wait two minutes and try again.", {
            id: toastId,
            duration: 2000,
          });
        }

        return;
      }
      toast.error(
        error?.data?.message ||
          error?.error ||
          "An error occurred during Login",
        {
          id: toastId,
          duration: 2000,
        },
      );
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

        {/* {!submitted ? (
          <> */}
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
            disabled={isLoading}
            className="w-full bg-[var(--highlight)] hover:bg-[var(--highlight)]/90 text-white font-semibold h-12"
          >
            {isLoading ? "Sending..." : "Reset Password"}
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
      </Card>
    </div>
  );
}
