"use client";

import React from "react";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Eye, EyeOff } from "lucide-react";
import { LockKeyhole } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useDispatch } from "react-redux";
import { toast } from "sonner";
import { useUserResetPasswordMutation } from "@/redux/api/authApi";
import {
  clearAuth,
  setAccessToken,
  setUserInfo,
} from "@/redux/slices/authSlice";
import Cookies from "universal-cookie";

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  // const [showPassword, setShowPassword] = useState(false);
  // const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [resetPassword] = useUserResetPasswordMutation();
  const dispatch = useDispatch();
  const cookies = new Cookies();

  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const calculateStrength = (pwd: string) => {
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[a-z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[!@#$%^&*]/.test(pwd)) strength++;
    return strength;
  };

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setPassword(e.target.value);
    setPasswordStrength(calculateStrength(e.target.value));
  };

  const handleSubmit1 = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("====================================");
    console.log(password, confirmPassword);
    console.log("====================================");
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const toastId = toast.loading("Password is reseting..");

    setIsLoading(true);
    console.log(data);
    const Updatepassword = {
      newPassword: password,
      confirmPassword,
    };
    try {
      const res = await resetPassword(Updatepassword).unwrap();

      dispatch(clearAuth());
      dispatch(setAccessToken(res?.data?.accessToken));
      dispatch(setUserInfo(res?.data?.user));
      cookies.set("waxi_dashboard_accessToken", res?.data?.accessToken, {
        path: "/",
        sameSite: "lax",
      });
      toast.success(res?.message || "Password successfully reset", {
        id: toastId,
        duration: 2000,
      });

      if (res?.data?.user?.role !== "admin") {
        return toast.warning("Please use admin Email to login Dashboard", {
          id: toastId,
          duration: 2000,
        });
      }

      router.push("/dashboard/overview");

      // setIsLoading(false);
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

  const strengthColors = [
    "bg-red-500",
    "bg-orange-500",
    "bg-yellow-500",
    "bg-lime-500",
    "bg-green-500",
  ];
  const strengthLabels = ["Very Weak", "Weak", "Fair", "Good", "Strong"];

  return (
    <div className="min-h-screen bg-[var(--main-bg)] flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-white p-8 border border-[var(--secondary-bg)] shadow-lg">
        {/* Icon */}
        <div className="flex justify-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[var(--main-bg)] flex items-center justify-center">
            <LockKeyhole className="w-8 h-8 text-[var(--highlight)]" />
          </div>
        </div>

        {/* Title */}
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-[var(--highlight)] mb-2">
            Create new password
          </h2>
          <p className="text-sm text-[var(--secondary-text)]">
            Your new password must be different to previously used passwords.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-[var(--secondary-text)] mb-2">
              Password
            </label>
            <div className="relative">
              <Input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={handlePasswordChange}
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

            {/* Password Strength */}
            {password && (
              <div className="mt-3 space-y-2">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <div
                      key={i}
                      className={`flex-1 h-2 rounded-full ${
                        i < passwordStrength
                          ? strengthColors[passwordStrength - 1]
                          : "bg-[var(--secondary-bg)]"
                      }`}
                    />
                  ))}
                </div>
                <p className="text-xs text-[var(--secondary-text)]">
                  Strength:{" "}
                  <span className="font-medium">
                    {strengthLabels[passwordStrength - 1]}
                  </span>
                </p>
              </div>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block text-sm font-semibold text-[var(--secondary-text)] mb-2">
              Confirm Password
            </label>
            <div className="relative">
              <Input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="bg-[var(--main-bg)] border-[var(--secondary-bg)] pr-10"
                placeholder="Enter Your Password"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[var(--secondary-text)]"
              >
                {showConfirmPassword ? (
                  <EyeOff className="w-4 h-4" />
                ) : (
                  <Eye className="w-4 h-4" />
                )}
              </button>
            </div>
            {confirmPassword && password !== confirmPassword && (
              <p className="text-xs text-[var(--bancolor)] mt-2">
                Passwords do not match
              </p>
            )}
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={
              password.length < 6 ||
              confirmPassword.length < 6 ||
              password !== confirmPassword ||
              isLoading
            }
            className="w-full bg-[var(--highlight)] hover:bg-[var(--highlight)]/90 text-white font-semibold h-12 disabled:opacity-50"
          >
            {isLoading ? "Creating..." : "Continue"}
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
