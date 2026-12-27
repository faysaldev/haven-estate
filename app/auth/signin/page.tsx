"use client";

import { homeFor } from "@/src/utils/roles";
import Link from "next/link";
import { AuthPanel, AuthError, SubmitButton } from "@/src/components/Auth/AuthPanel";
import { apiError as errorMessage } from "@/src/utils/apiError";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FormInput from "@/src/components/Auth/FormInput";
import { useLoginMutation } from "@/src/redux/features/auth/authApi";
import { toast } from "sonner";
import { Mail, Lock } from "lucide-react";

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
    const first = Object.keys(newErrors)[0];
    if (first) document.getElementById(first)?.focus();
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
      } catch (error) {
        if (
          errorMessage(error, "") === "Email is not verified. Please check your email to verify."
        ) {
          router.push("/auth/otp-verification?email=" + encodeURIComponent(formData.email));
          toast.error("Email is not verified. Please check your email to verify.");
        } else {
          setApiError(errorMessage(error, "Could not sign in. Please try again."));
        }
      }
    }
  };

  return (
    <AuthPanel
      title="Welcome back"
      description="Sign in to manage your viewings and bookings."
      footer={
        <>
          Don’t have an account? <Link href="/auth/signup">Create account</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} method="post">
        <AuthError message={apiError} />
        <FormInput
          id="email"
          name="email"
          type="email"
          autoComplete="username"
          label="Email address"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="you@example.com"
          error={errors.email}
          required
          icon={<Mail size={19} />}
        />
        <FormInput
          id="password"
          name="password"
          type="password"
          autoComplete="current-password"
          label="Password"
          value={formData.password}
          onChange={handleInputChange}
          placeholder="Enter your password"
          error={errors.password}
          required
          showPasswordToggle
          icon={<Lock size={18} />}
          action={<Link href="/auth/forgot-password">Forgot password?</Link>}
        />
        <SubmitButton loading={isLoading} pending="Signing in…">
          Sign in
        </SubmitButton>
      </form>
    </AuthPanel>
  );
};
export default SignInPage;
