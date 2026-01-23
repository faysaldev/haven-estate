/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FormInput from "@/src/components/Auth/FormInput";
import { useLoginMutation } from "@/src/redux/features/auth/authApi";
import { toast } from "sonner";
import { useDispatch } from "react-redux";
import { setUser } from "@/src/redux/features/auth/authSlice";
import { User } from "@/src/redux/features/auth/authSlice";
import { Mail, Lock, ArrowRight, AlertCircle, Loader2 } from "lucide-react";

interface FormData {
  email: string;
  password: string;
}

const SignInPage = () => {
  const router = useRouter();
  const [loginUser, { isLoading }] = useLoginMutation();
  const dispatch = useDispatch();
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
        const { user, accessToken } = result.data;
        const { _id, name, email, role, image, phoneNumber, isEmailVerified } =
          user;

        const finalUserData: User = {
          _id,
          name,
          email,
          role,
          image: image || null,
          phoneNumber,
          isEmailVerified,
        };

        dispatch(
          setUser({
            user: finalUserData,
            token: accessToken,
          })
        );
        if (role != "user") {
          router.push("/admin");
        } else {
          router.push("/buyer");
        }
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
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#235C47] to-[#1a4a38] mb-4 shadow-lg shadow-[#235C47]/20">
          <Lock className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-serif font-bold text-[#235C47]">Welcome Back</h2>
        <p className="mt-2 text-[#235C47]/60">Sign in to access your account</p>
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
            className="text-sm font-medium text-[#235C47] hover:text-[#1a4a38] transition-colors focus:outline-none focus:underline"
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
              ? "bg-[#235C47]/50 cursor-not-allowed"
              : "bg-gradient-to-r from-[#235C47] to-[#1a4a38] hover:shadow-lg hover:shadow-[#235C47]/30 hover:scale-[1.02] active:scale-[0.98]"
            }
            focus:outline-none focus:ring-2 focus:ring-[#235C47] focus:ring-offset-2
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
          <div className="w-full border-t border-[#235C47]/10"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-[#235C47]/50">or</span>
        </div>
      </div>

      {/* Sign up link */}
      <div className="text-center">
        <p className="text-[#235C47]/60">
          Don&apos;t have an account?{" "}
          <button
            onClick={() => router.push("/auth/signup")}
            className="font-semibold text-[#235C47] hover:text-[#1a4a38] transition-colors focus:outline-none focus:underline"
          >
            Create Account
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;
