"use client";

import Link from "next/link";
import styles from "@/src/components/Auth/auth.module.css";
import { AuthPanel, AuthError, SubmitButton } from "@/src/components/Auth/AuthPanel";
import { apiError as errorMessage } from "@/src/utils/apiError";
import React, { useState } from "react";
import { useRouter } from "next/navigation";
import FormInput from "@/src/components/Auth/FormInput";
import { useRegisterMutation } from "@/src/redux/features/auth/authApi";
import { User, Mail, Phone } from "lucide-react";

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
    } else if (
      formData.password.length < 8 ||
      !/[a-zA-Z]/.test(formData.password) ||
      !/\d/.test(formData.password)
    ) {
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
    const first = ["name", "email", "phoneNumber", "password", "confirmPassword"].find(
      (key) => newErrors[key],
    );
    if (first) document.getElementById(first)?.focus();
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
        router.push("/auth/otp-verification?email=" + encodeURIComponent(formData.email));
      } catch (error) {
        setApiError(errorMessage(error, "Could not create your account. Please try again."));
      }
    }
  };

  return (
    <AuthPanel
      title="Create your account"
      description="Book property visits and keep track of your requests."
      footer={
        <>
          Already have an account? <Link href="/auth/signin">Sign in</Link>
        </>
      }
    >
      <form onSubmit={handleSubmit} method="post" className={styles.signup}>
        <AuthError message={apiError} />
        <FormInput
          id="name"
          name="name"
          type="text"
          autoComplete="name"
          label="Full name"
          value={formData.name}
          onChange={handleInputChange}
          placeholder="Your full name"
          error={errors.name}
          required
          icon={<User size={19} />}
        />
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
        <FormInput
          id="phoneNumber"
          name="phoneNumber"
          type="tel"
          autoComplete="tel"
          label="Phone number"
          value={formData.phoneNumber}
          onChange={handleInputChange}
          placeholder="+880 1XXX-XXXXXX"
          error={errors.phoneNumber}
          required
          icon={<Phone size={18} />}
        />
        <div className={styles.passwords}>
          <FormInput
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            label="Password"
            placeholder="Create password"
            required
            showPasswordToggle
            value={formData.password}
            onChange={handleInputChange}
            error={errors.password}
            aria-describedby="password-rule"
          />
          <FormInput
            id="confirmPassword"
            name="confirmPassword"
            type="password"
            autoComplete="new-password"
            label="Confirm password"
            placeholder="Repeat password"
            required
            showPasswordToggle
            value={confirmPassword}
            error={errors.confirmPassword}
            onChange={(event) => {
              setConfirmPassword(event.target.value);
              setErrors({ ...errors, confirmPassword: "" });
              setApiError(null);
            }}
          />
        </div>
        <p id="password-rule" className={styles.hint}>
          Use at least 8 characters, including a letter and a number.
        </p>
        <SubmitButton loading={isLoading} pending="Creating account…">
          Create account
        </SubmitButton>
        <p className={styles.hint}>
          By creating an account, you agree to our{" "}
          <a href="/terms-conditions" target="_blank" rel="noopener">
            Terms
          </a>{" "}
          and{" "}
          <a href="/privacy-policy" target="_blank" rel="noopener">
            Privacy Policy
          </a>
          .
        </p>
      </form>
    </AuthPanel>
  );
};
export default SignUpPage;
