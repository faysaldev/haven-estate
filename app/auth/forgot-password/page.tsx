"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { useForgetPasswordMutation, useResetPasswordMutation } from "@/src/redux/features/auth/authApi";
import { toast } from "sonner";
import FormInput from "@/src/components/Auth/FormInput";
import { Mail, ArrowRight, ArrowLeft, KeyRound, Loader2, CheckCircle } from "lucide-react";

interface FormData {
  email: string;
}

const ForgotPasswordPage = () => {
  const router = useRouter();
  const [formData, setFormData] = useState<FormData>({
    email: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sendCode, { isLoading }] = useForgetPasswordMutation();
  const [resetPassword, { isLoading: saving }] = useResetPasswordMutation();
  const [code, setCode] = useState("");
  const [newPassword, setPassword] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });

    // Clear error when user starts typing
    if (errors[name]) {
      setErrors({
        ...errors,
        [name]: "",
      });
    }
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (validateForm()) {
      try {
        await sendCode(formData).unwrap();
        setIsSuccess(true);
      } catch {
        toast.error("Could not request a code. Try again later.");
      }
    }
  };

  const handleReset = async (event: React.FormEvent) => {
    event.preventDefault();
    try {
      await resetPassword({ ...formData, code, newPassword }).unwrap();
      toast.success("Password updated. Sign in with your new password.");
      router.replace("/auth/signin");
    } catch {
      toast.error("Could not reset your password. Check the code and use a different password.");
    }
  };

  // Success state
  if (isSuccess) {
    return (
      <div className="w-full text-center">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-green-100 mb-6 animate-[scaleIn_0.3s_ease-out]">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>
        <h2 className="text-2xl font-sans font-bold text-[#235C47] mb-2">Check Your Email</h2>
        <p className="text-[#235C47] mb-6">
          If your account is verified, a code will arrive at
          <span className="block font-semibold text-[#235C47] mt-1">{formData.email}</span>
        </p>
        <form onSubmit={handleReset} className="space-y-4 text-left mb-4">
          <label className="block text-[#235C47]">
            Six-digit code (valid for 5 minutes)
            <input className="mt-2 block w-full rounded-xl border p-3" value={code}
              onChange={event => setCode(event.target.value)} autoComplete="one-time-code"
              required inputMode="numeric" maxLength={6} pattern="[0-9]{6}" />
          </label>
          <label className="block text-[#235C47]">
            New password
            <input type="password" autoComplete="new-password" required minLength={8}
              pattern="(?=.*[a-zA-Z])(?=.*[0-9]).{8,}" aria-describedby="password-rule"
              className="mt-2 block w-full rounded-xl border p-3" value={newPassword}
              onChange={event => setPassword(event.target.value)} />
          </label>
          <p id="password-rule" className="text-sm">Use at least 8 characters, including a letter and a number.</p>
          <button type="submit" disabled={saving} className="w-full rounded-xl p-3 bg-[#235C47] text-white font-semibold">
            {saving ? "Updating…" : "Reset password"}
          </button>
        </form>
        <div className="space-y-3">
          <button
            onClick={() => { setIsSuccess(false); setCode(""); setPassword(""); }}
            className="w-full py-3 px-6 rounded-xl font-semibold text-[#235C47] border-2 border-[#235C47]/20 hover:bg-[#235C47]/5 transition-all duration-300"
          >
            Request a new code
          </button>
          <button
            onClick={() => router.push("/auth/signin")}
            className="w-full py-3 px-6 rounded-xl font-semibold text-white bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:shadow-lg hover:shadow-[#235C47]/30 transition-all duration-300"
          >
            Back to Sign In
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#235C47] to-[#1a4a38] mb-4 shadow-lg shadow-[#235C47]/20">
          <KeyRound className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-sans font-bold text-[#235C47]">Reset Password</h2>
        <p className="mt-2 text-[#235C47]/60">
          Enter your email and we&apos;ll send you a reset code
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <FormInput
          id="email"
          name="email"
          type="email"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="you@example.com"
          label="Email Address"
          error={errors.email}
          required
          icon={<Mail className="w-5 h-5" />}
        />

        {/* Submit button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`
            w-full py-3.5 px-6 rounded-xl font-semibold text-white
            flex items-center justify-center gap-2
            transition-all duration-300
            ${isLoading
              ? "bg-[#235C47]/50 cursor-not-allowed"
              : "bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:shadow-lg hover:shadow-[#235C47]/30 hover:scale-[1.02] active:scale-[0.98]"
            }
            focus:outline-none focus:ring-2 focus:ring-[#235C47] focus:ring-offset-2
          `}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Sending Code...
            </>
          ) : (
            <>
              Send Reset Code
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="relative my-8">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#235C47]/10"></div>
        </div>
      </div>

      {/* Back to sign in */}
      <button
        onClick={() => router.push("/auth/signin")}
        className="w-full flex items-center justify-center gap-2 py-3 px-6 rounded-xl font-semibold text-[#235C47] border-2 border-[#235C47]/20 hover:bg-[#235C47] hover:text-white hover:border-[#235C47] transition-all duration-300 group"
      >
        <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform duration-300" />
        Back to Sign In
      </button>
    </div>
  );
};

export default ForgotPasswordPage;
