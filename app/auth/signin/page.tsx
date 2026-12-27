/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { homeFor } from "@/src/utils/roles";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FormInput from "@/src/components/Auth/FormInput";
import { useLoginMutation } from "@/src/redux/features/auth/authApi";
import { toast } from "sonner";
import { Mail, Lock, ArrowRight, AlertCircle, Loader2 } from "lucide-react";

interface FormData {
  email: string;
  password: string;
}

const SignInPage = () => {
  const router = useRouter();
  const [loginUser, { isLoading }] = useLoginMutation();
  const [formData, setFormData] = useState<FormData>({
    email: "",
    password: "",
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string | null>(null);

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
    setApiError(null);
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!formData.email) {
      newErrors.email = "Email is required";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Email is invalid";
    }

    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (validateForm()) {
      try {
        const result = await loginUser({
          email: formData.email,
          password: formData.password,
          fcmToken: "fms demo...",
        }).unwrap();
        // A full navigation clears the previous account's client and route caches.
        window.location.replace(homeFor(result.data.user.role));
      } catch (error: any) {
        if (
          error.data?.error ==
          "Email is not verified. Please check your email to verify."
        ) {
          router.push(
            "/auth/otp-verification?email=" + encodeURIComponent(formData.email)
          );
          toast.error(
            "Email is not verified. Please check your email to verify."
          );
        } else {
          setApiError(error.data?.error || "An error occurred during sign in");
        }
      }
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-haven-action to-haven-navy mb-4 shadow-sm">
          <Lock className="w-7 h-7 text-white" />
        </div>
        <h1 className="text-3xl font-sans font-bold text-haven-navy">Welcome Back</h1>
        <p className="mt-2 text-haven-muted">Sign in to access your account</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {/* API Error */}
        {apiError && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl animate-[fadeIn_0.3s_ease-out]">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-600">{apiError}</p>
          </div>
        )}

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

        <FormInput
          id="password"
          name="password"
          type="password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Enter your password"
          label="Password"
          error={errors.password}
          required
          showPasswordToggle
          icon={<Lock className="w-5 h-5" />}
        />

        {/* Forgot password link */}
        <div className="flex justify-end">
          <button
            type="button"
            onClick={() => router.push("/auth/forgot-password")}
            className="text-sm font-medium text-haven-navy hover:text-haven-navy transition-colors focus:outline-none focus:underline"
          >
            Forgot password?
          </button>
        </div>

        {/* Submit button */}
        <button
          type="submit"
          disabled={isLoading}
          className={`
            w-full py-3.5 px-6 rounded-xl font-semibold text-white
            flex items-center justify-center gap-2
            transition-all duration-300
            ${isLoading
              ? "bg-haven-deep/50 cursor-not-allowed"
              : "bg-haven-action hover:bg-haven-navy hover:shadow-lg hover:shadow-haven-navy/30 hover:scale-[1.02] active:scale-[0.98]"
            }
            focus:outline-none focus:ring-2 focus:ring-glass-blue focus:ring-offset-2
          `}
        >
          {isLoading ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" />
              Signing In...
            </>
          ) : (
            <>
              Sign In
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
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-haven-muted">or</span>
        </div>
      </div>

      {/* Sign up link */}
      <div className="text-center">
        <p className="text-haven-muted">
          Don&apos;t have an account?{" "}
          <button
            onClick={() => router.push("/auth/signup")}
            className="font-semibold text-haven-navy hover:text-haven-navy transition-colors focus:outline-none focus:underline"
          >
            Create Account
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;
