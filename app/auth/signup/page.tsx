/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FormInput from "@/src/components/Auth/FormInput";
import { useRegisterMutation } from "@/src/redux/features/auth/authApi";
import { User, Mail, Phone, Lock, ArrowRight, AlertCircle, Loader2, UserPlus } from "lucide-react";

interface FormData {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  role: string;
}

const SignUpPage = () => {
  const router = useRouter();
  const [createUser, { isLoading }] = useRegisterMutation();
  const [formData, setFormData] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    phoneNumber: "",
    role: "user",
  });
  const [confirmPassword, setConfirmPassword] = useState("");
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
    } else if (formData.password.length < 8 || !/[a-zA-Z]/.test(formData.password) || !/\d/.test(formData.password)) {
      newErrors.password = "Use at least 8 characters, including a letter and a number";
    }

    if (formData.name.trim().length < 3) {
      newErrors.name = "Enter at least 3 characters for your name";
    }

    if (formData.phoneNumber.trim().length < 10) {
      newErrors.phoneNumber = "Enter at least 10 characters for your phone number";
    }

    if (confirmPassword !== formData.password) {
      newErrors.confirmPassword = "Passwords do not match";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setApiError(null);

    if (validateForm()) {
      try {
        await createUser({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          phoneNumber: formData.phoneNumber,
          role: formData.role,
        }).unwrap();

        // Redirect to OTP verification page after successful sign up
        router.push(
          "/auth/otp-verification?email=" + encodeURIComponent(formData.email)
        );
      } catch (error: any) {
        console.error("Sign up failed:", error);
        setApiError(error.data?.error || "An error occurred during sign up");
      }
    }
  };

  return (
    <div className="w-full">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#235C47] to-[#1a4a38] mb-4 shadow-lg shadow-[#235C47]/20">
          <UserPlus className="w-7 h-7 text-white" />
        </div>
        <h2 className="text-3xl font-sans font-bold text-[#235C47]">Create Account</h2>
        <p className="mt-2 text-[#235C47]/60">Join us to find your dream home</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* API Error */}
        {apiError && (
          <div className="flex items-start gap-3 p-4 bg-red-50 border border-red-200 rounded-xl animate-[fadeIn_0.3s_ease-out]">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-red-600">{apiError}</p>
          </div>
        )}

        <FormInput
          id="name"
          name="name"
          type="text"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="John Doe"
          label="Full Name"
          error={errors.name}
          required
          icon={<User className="w-5 h-5" />}
        />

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
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          value={formData.phoneNumber}
          onChange={handleInputChange}
          placeholder="+880 1XXX-XXXXXX"
          label="Phone Number"
          error={errors.phoneNumber}
          required
          icon={<Phone className="w-5 h-5" />}
        />

        {/* Password fields in a grid on larger screens */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormInput
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Min. 6 characters"
            label="Password"
            error={errors.password}
            required
            showPasswordToggle
            icon={<Lock className="w-5 h-5" />}
          />

          <FormInput
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) {
                setErrors({
                  ...errors,
                  confirmPassword: "",
                });
              }
            }}
            placeholder="Confirm password"
            label="Confirm Password"
            error={errors.confirmPassword}
            required
            showPasswordToggle
            icon={<Lock className="w-5 h-5" />}
          />
        </div>

        {/* Terms notice */}
        <p className="text-xs text-[#235C47]/50 text-center">
          By creating an account, you agree to our{" "}
          <span className="text-[#235C47] hover:underline cursor-pointer">Terms of Service</span>
          {" "}and{" "}
          <span className="text-[#235C47] hover:underline cursor-pointer">Privacy Policy</span>
        </p>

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
              Creating Account...
            </>
          ) : (
            <>
              Create Account
              <ArrowRight className="w-5 h-5" />
            </>
          )}
        </button>
      </form>

      {/* Divider */}
      <div className="relative my-6">
        <div className="absolute inset-0 flex items-center">
          <div className="w-full border-t border-[#235C47]/10"></div>
        </div>
        <div className="relative flex justify-center text-sm">
          <span className="px-4 bg-white text-[#235C47]/50">or</span>
        </div>
      </div>

      {/* Sign in link */}
      <div className="text-center">
        <p className="text-[#235C47]/60">
          Already have an account?{" "}
          <button
            onClick={() => router.push("/auth/signin")}
            className="font-semibold text-[#235C47] hover:text-[#1a4a38] transition-colors focus:outline-none focus:underline"
          >
            Sign In
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignUpPage;
