/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState, useEffect, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import {
  useResendVerificationMutation,
  useVerifyEmailMutation,
} from "@/src/redux/features/auth/authApi";
import { toast } from "sonner";
import { ShieldCheck, ArrowRight, AlertCircle, Loader2, RefreshCw, Mail, ArrowLeft } from "lucide-react";

const OTPVerificationPage = () => {
  const router = useRouter();
  const [verifiedEmail, { isLoading: isVerifying }] = useVerifyEmailMutation();
  const [resendVerifyEmail, { isLoading: isResending }] =
    useResendVerificationMutation();
  const email = useSearchParams().get("email");

  const [otp, setOtp] = useState<string[]>(["", "", "", "", "", ""]);
  const [timeLeft, setTimeLeft] = useState<number>(300); // 5 minutes in seconds
  const [apiError, setApiError] = useState<string | null>(null);
  const inputRefs = useRef<Array<HTMLInputElement | null>>([]);

  // Timer effect
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (timeLeft > 0) {
      timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [timeLeft]);

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>,
    index: number
  ) => {
    const value = e.target.value;
    if (/^\d$/.test(value) || value === "") {
      const newOtp = [...otp];
      newOtp[index] = value;
      setOtp(newOtp);
      setApiError(null);

      // Move to next input if value is entered and not the last input
      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  // Handle paste event
  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasteData = e.clipboardData
      .getData("text/plain")
      .replace(/\D/g, "")
      .substring(0, 6);

    const newOtp = Array(6).fill("");
    for (let i = 0; i < pasteData.length; i++) {
      newOtp[i] = pasteData[i];
    }

    setOtp(newOtp);

    // Focus on the last filled input or the first empty one
    const lastFilledIndex = Math.min(pasteData.length, 5);
    inputRefs.current[lastFilledIndex]?.focus();
  };

  // Handle key down events
  const handleKeyDown = (
    e: React.KeyboardEvent<HTMLInputElement>,
    index: number
  ) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Format time for display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);
    const otpCode = otp.join("");
    if (otpCode.length === 6 && email) {
      try {
        await verifiedEmail({
          email: email,
          code: otpCode,
        }).unwrap();

        toast.success("Email verified successfully!");
        router.push("/auth/signin");
      } catch (error: any) {
        setApiError(
          error.data?.error || "An error occurred during OTP verification"
        );
      }
    } else if (!email) {
      setApiError("Email is required for verification.");
    }
  };

  // Handle resend OTP
  const handleResendOTP = async () => {
    if (timeLeft === 0 && email) {
      try {
        const result = await resendVerifyEmail({ email: email }).unwrap();
        toast.success(
          result.data.message || "OTP has been resent to your email."
        );
        setTimeLeft(300); // Reset timer to 5 minutes
        setOtp(["", "", "", "", "", ""]); // Clear OTP inputs
      } catch (error: any) {
        console.error("OTP resend failed:", error);
        setApiError(
          error.data?.error || "An error occurred while resending OTP"
        );
      }
    } else if (!email) {
      setApiError("Email is required to resend OTP.");
    }
  };

  const isOtpComplete = otp.every((digit) => digit !== "");

  return (
    <div className="w-full">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-haven-action to-haven-navy mb-4 shadow-sm">
          <ShieldCheck className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-sans font-bold text-haven-navy">
          Verify Your Email
        </h2>
        <p className="mt-2 text-haven-muted">
          Enter the 6-digit code sent to
        </p>
        {email && (
          <div className="flex items-center justify-center gap-2 mt-2 p-2 bg-haven-deep/5 rounded-lg">
            <Mail className="w-4 h-4 text-haven-navy" />
            <span className="font-medium text-haven-navy text-sm">{email}</span>
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* API Error */}
        {apiError && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl animate-[fadeIn_0.3s_ease-out]">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-600">{apiError}</p>
          </div>
        )}

        {/* OTP Inputs */}
        <div className="space-y-4">
          <div className="flex justify-center gap-2 sm:gap-3">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                aria-label={`Digit ${index + 1} of 6`}
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(e, index)}
                onPaste={index === 0 ? handlePaste : undefined}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`
                  w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl font-bold
                  border-2 rounded-xl bg-white
                  transition-all duration-300
                  ${digit
                    ? "border-haven-action bg-haven-deep/5"
                    : "border-haven-navy/20"
                  }
                  focus:outline-none focus:border-glass-blue focus:ring-2 focus:ring-glass-blue/20
                  hover:border-haven-navy/40
                  disabled:opacity-50 disabled:cursor-not-allowed
                  text-haven-navy
                `}
                disabled={isVerifying}
              />
            ))}
          </div>

          {/* Timer and Resend */}
          <div className="text-center">
            {timeLeft > 0 ? (
              <div className="flex items-center justify-center gap-2 text-haven-muted">
                <div className="w-2 h-2 rounded-full bg-haven-deep/40 animate-pulse" />
                <p className="text-sm">
                  Resend code in{" "}
                  <span className="font-semibold text-haven-navy tabular-nums">
                    {formatTime(timeLeft)}
                  </span>
                </p>
              </div>
            ) : (
              <button
                type="button"
                onClick={handleResendOTP}
                disabled={isResending}
                className={`
                  inline-flex items-center gap-2 text-sm font-semibold
                  transition-all duration-300
                  ${isResending
                    ? "text-haven-navy/40 cursor-not-allowed"
                    : "text-haven-navy hover:text-haven-navy hover:underline"
                  }
                `}
              >
                {isResending ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>
                    <RefreshCw className="w-4 h-4" />
                    Resend Code
                  </>
                )}
              </button>
            )}
          </div>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isVerifying || !isOtpComplete}
          className={`
            w-full py-3.5 px-6 rounded-xl font-semibold text-white
            flex items-center justify-center gap-2
            transition-all duration-300
            ${isVerifying || !isOtpComplete
              ? "bg-haven-deep/50 cursor-not-allowed"
              : "bg-haven-action hover:bg-haven-navy hover:shadow-lg hover:shadow-haven-navy/30 hover:scale-[1.02] active:scale-[0.98]"
            }
            focus:outline-none focus:ring-2 focus:ring-glass-blue focus:ring-offset-2
          `}
        >
          {isVerifying ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Verifying...
            </>
          ) : (
            <>
              Verify Email
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-haven-navy/10"></div>
        </div>
      </div>

      {/* Back to sign up */}
      <button
        onClick={() => router.push("/auth/signup")}
        className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-haven-navy border-2 border-haven-navy/20 hover:bg-haven-action hover:text-white hover:border-haven-action transition-all duration-300 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
        Back to Sign Up
      </button>
    </div>
  );
};

export default function VerificationPage() {
  return <React.Suspense fallback={null}><OTPVerificationPage /></React.Suspense>;
}
