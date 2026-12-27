"use client";

import styles from "@/src/components/Auth/auth.module.css";
import { AuthPanel, AuthError, SubmitButton, BackToSignIn } from "@/src/components/Auth/AuthPanel";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import {
  useForgetPasswordMutation,
  useResetPasswordMutation,
} from "@/src/redux/features/auth/authApi";
import { toast } from "sonner";
import FormInput from "@/src/components/Auth/FormInput";
import { Mail, Lock, KeyRound } from "lucide-react";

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
  const [error, setError] = useState<string | null>(null);
  const [code, setCode] = useState("");
  const [newPassword, setPassword] = useState("");
  const [isSuccess, setIsSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setError(null);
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
    const first = Object.keys(newErrors)[0];
    if (first) document.getElementById(first)?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (validateForm()) {
      try {
        await sendCode(formData).unwrap();
        setIsSuccess(true);
      } catch {
        setError("Could not request a code. Try again later.");
      }
    }
  };

  const handleReset = async (event: React.FormEvent) => {
    event.preventDefault();
    setError(null);
    try {
      await resetPassword({ ...formData, code, newPassword }).unwrap();
      toast.success("Password updated. Sign in with your new password.");
      router.replace("/auth/signin");
    } catch {
      setError("Could not reset your password. Check the code and use a different password.");
    }
  };

  if (isSuccess) {
    return (
      <AuthPanel
        key="reset"
        title="Check your email"
        description={
          <>
            If your account is verified, a six-digit code will arrive at{" "}
            <strong>{formData.email}</strong>. It expires in 5 minutes.
          </>
        }
        footer={<BackToSignIn />}
      >
        <form onSubmit={handleReset} method="post">
          <AuthError message={error} />
          <FormInput
            id="code"
            name="code"
            label="Reset code"
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            maxLength={6}
            pattern="[0-9]{6}"
            required
            icon={<KeyRound size={19} />}
            placeholder="Six-digit code"
            value={code}
            onChange={(e) => {
              setError(null);
              setCode(e.target.value);
            }}
            action={
              <button
                type="button"
                className={styles.resend}
                disabled={saving}
                onClick={() => {
                  setIsSuccess(false);
                  setCode("");
                  setPassword("");
                  setError(null);
                }}
              >
                Request a new code
              </button>
            }
          />
          <FormInput
            id="newPassword"
            name="newPassword"
            type="password"
            autoComplete="new-password"
            required
            minLength={8}
            pattern="(?=.*[a-zA-Z])(?=.*[0-9]).{8,}"
            aria-describedby="password-rule"
            value={newPassword}
            onChange={(e) => {
              setPassword(e.target.value);
              setError(null);
            }}
            label="New password"
            icon={<Lock size={18} />}
            showPasswordToggle
            placeholder="Enter a new password"
          />
          <p id="password-rule" className={styles.hint}>
            Use at least 8 characters, including a letter and a number.
          </p>
          <SubmitButton loading={saving} pending="Updating…">
            Reset password
          </SubmitButton>
        </form>
      </AuthPanel>
    );
  }

  return (
    <AuthPanel
      key="request"
      title="Forgot password?"
      description="Enter your account email and we’ll send you a password reset code."
      footer={<BackToSignIn />}
    >
      <form onSubmit={handleSubmit} method="post">
        <AuthError message={error} />
        <FormInput
          id="email"
          name="email"
          type="email"
          autoComplete="email"
          label="Email address"
          value={formData.email}
          onChange={handleInputChange}
          placeholder="you@example.com"
          error={errors.email}
          required
          icon={<Mail size={19} />}
        />
        <SubmitButton loading={isLoading} pending="Sending code…">
          Send reset code
        </SubmitButton>
      </form>
    </AuthPanel>
  );
};
export default ForgotPasswordPage;
