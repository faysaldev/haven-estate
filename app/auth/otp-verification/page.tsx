"use client";

import Link from "next/link";
import { Suspense, useEffect, useRef, useState, type FormEvent } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { ArrowLeft, Mail, RefreshCw } from "lucide-react";
import { toast } from "sonner";
import { AuthPanel, AuthError, SubmitButton } from "@/src/components/Auth/AuthPanel";
import FormInput from "@/src/components/Auth/FormInput";
import styles from "@/src/components/Auth/auth.module.css";
import {
  useResendVerificationMutation,
  useVerifyEmailMutation,
} from "@/src/redux/features/auth/authApi";
import { apiError } from "@/src/utils/apiError";

const cooldown = 300;
const emptyCode = () => Array<string>(6).fill("");

function Verification({ address }: { address: string }) {
  const router = useRouter();
  const [verify, { isLoading: verifying }] = useVerifyEmailMutation();
  const [resend, { isLoading: resending }] = useResendVerificationMutation();
  const [email, setEmail] = useState(address);
  const [otp, setOtp] = useState(emptyCode);
  const [timeLeft, setTimeLeft] = useState(cooldown);
  const [error, setError] = useState<string | null>(null);
  const inputs = useRef<Array<HTMLInputElement | null>>([]);
  const counting = timeLeft > 0;

  useEffect(() => {
    if (!counting) return;
    // Background tabs can throttle intervals. Measure elapsed time on each tick.
    const deadline = Date.now() + cooldown * 1000;
    const timer = window.setInterval(() => {
      setTimeLeft(Math.max(0, Math.ceil((deadline - Date.now()) / 1000)));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [counting]);

  function enter(value: string, index: number, paste = false) {
    if (verifying || resending) return;
    const digits = value.replace(/\D/g, "").slice(0, 6);
    if (value && !digits) return;
    const next = paste ? emptyCode() : [...otp];
    // Mobile autofill can send the whole code to one cell.
    const start = digits.length === 6 ? 0 : index;
    if (digits) {
      for (let i = 0; i < digits.length && start + i < 6; i++) next[start + i] = digits[i];
    } else next[start] = "";
    setOtp(next);
    setError(null);
    if (digits) inputs.current[Math.min(start + digits.length, 5)]?.focus();
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (verifying || resending || !email || otp.includes("")) return;
    setError(null);
    try {
      await verify({ email, code: otp.join("") }).unwrap();
      toast.success("Email verified successfully!");
      router.push("/auth/signin");
    } catch (err) {
      setError(apiError(err, "Could not verify your email. Please try again."));
      inputs.current[0]?.select();
    }
  }

  async function sendAgain() {
    if (counting || verifying || resending || !email) return;
    setError(null);
    try {
      const result = await resend({ email }).unwrap();
      toast.success(result.data?.message || "Check your inbox for a new code.");
      setOtp(emptyCode());
      setTimeLeft(cooldown);
      inputs.current[0]?.focus();
    } catch (err) {
      setError(apiError(err, "Could not resend the code. Please try again."));
    }
  }

  return (
    <AuthPanel
      title="Verify your email"
      description={
        address ? (
          <>
            Enter the six-digit code sent to <strong>{address}</strong>.
          </>
        ) : (
          "Enter the email you signed up with and the six-digit code from your inbox."
        )
      }
      footer={
        <Link href="/auth/signup">
          <ArrowLeft size={16} /> Back to sign up
        </Link>
      }
    >
      <form onSubmit={submit} method="post">
        <AuthError message={error} />
        {!address && (
          <FormInput
            id="email"
            name="email"
            label="Email address"
            type="email"
            required
            icon={<Mail size={19} />}
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              setError(null);
            }}
          />
        )}
        <fieldset className="min-w-0">
          <legend className="text-sm font-medium">Verification code</legend>
          <div className={styles.digits}>
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={(el) => {
                  inputs.current[i] = el;
                }}
                type="text"
                inputMode="numeric"
                aria-label={`Digit ${i + 1} of 6`}
                aria-invalid={error ? true : undefined}
                autoComplete={i === 0 ? "one-time-code" : "off"}
                maxLength={i === 0 ? 6 : 1}
                value={digit}
                data-filled={!!digit}
                readOnly={verifying || resending}
                onFocus={(e) => e.target.select()}
                onChange={(e) => enter(e.target.value, i)}
                onPaste={(e) => {
                  e.preventDefault();
                  enter(e.clipboardData.getData("text/plain"), 0, true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Backspace" && !digit && i > 0) {
                    e.preventDefault();
                    inputs.current[i - 1]?.focus();
                  }
                  if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
                    e.preventDefault();
                    inputs.current[i + (e.key === "ArrowLeft" ? -1 : 1)]?.focus();
                  }
                }}
              />
            ))}
          </div>
        </fieldset>
        <div className={styles.timer}>
          {counting ? (
            <>
              <svg
                aria-hidden="true"
                width="18"
                height="18"
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <circle cx="10" cy="10" r="8" opacity=".16" />
                <circle
                  cx="10"
                  cy="10"
                  r="8"
                  pathLength="1"
                  strokeDasharray="1"
                  strokeDashoffset={1 - timeLeft / cooldown}
                  transform="rotate(-90 10 10)"
                />
              </svg>
              Resend code in {String(Math.floor(timeLeft / 60)).padStart(2, "0")}:
              {String(timeLeft % 60).padStart(2, "0")}
            </>
          ) : (
            <button
              type="button"
              className={styles.resend}
              onClick={sendAgain}
              disabled={verifying || resending || !email}
            >
              <RefreshCw size={16} />
              {resending ? "Sending…" : "Resend code"}
            </button>
          )}
        </div>
        <SubmitButton
          loading={verifying}
          pending="Verifying…"
          disabled={resending || otp.includes("") || !email}
        >
          Verify email
        </SubmitButton>
      </form>
    </AuthPanel>
  );
}

function VerificationPage() {
  const email = useSearchParams().get("email") || "";
  return <Verification key={email} address={email} />;
}

export default function Page() {
  return (
    <Suspense fallback={<p role="status">Loading verification…</p>}>
      <VerificationPage />
    </Suspense>
  );
}
