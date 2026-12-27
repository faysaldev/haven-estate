"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StatusPage from "@/src/components/Common/StatusPage";
import { CircleX } from "lucide-react";
import { useRouter } from "next/navigation";

export default function BookingCancelPage() {
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);
  useEffect(() => {
    // Countdown timer
    const countdownTimer = setInterval(() => {
      setCountdown((prev) => {
        if (prev <= 1) {
          clearInterval(countdownTimer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    // Auto redirect to home after 5 seconds
    const redirectTimer = setTimeout(() => {
      router.push("/");
    }, 5000);

    return () => {
      clearInterval(countdownTimer);
      clearTimeout(redirectTimer);
    };
  }, [router]);

  return (
    <StatusPage>
      <CircleX size={65} strokeWidth={1.5} className="mx-auto mb-6 text-haven-action" />
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-medium tracking-tighter text-haven-navy mb-4">
        Checkout cancelled
      </h1>
      <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
        Check your booking status before trying again.
      </p>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 justify-center">
        <Link
          href="/"
          className="px-8 py-3 bg-haven-action text-white font-medium rounded-full hover:bg-haven-navy focus:outline-none focus:ring-2 focus:ring-glass-blue focus:ring-opacity-50"
        >
          Go Home
        </Link>
        <Link
          href="/buyer/bookings"
          className="px-8 py-3 bg-haven-mist text-haven-navy font-medium rounded-full hover:bg-slate-200 focus:outline-none focus:ring-2 focus:ring-glass-blue focus:ring-opacity-50"
        >
          View Bookings
        </Link>
      </div>

      {/* Countdown Timer */}
      <p className="mt-6 text-gray-500 text-sm">
        Redirecting to home in <span className="font-medium text-haven-navy">{countdown}</span>{" "}
        seconds...
      </p>
    </StatusPage>
  );
}
