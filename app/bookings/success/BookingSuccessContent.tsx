"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useCheckPaymentStatusQuery } from "@/src/redux/features/Buyer/buyers";

export default function BookingSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [countdown, setCountdown] = useState(5);
  const valid = !!sessionId && /^cs_[a-zA-Z0-9_]+$/.test(sessionId);
  const { currentData, isFetching, refetch } = useCheckPaymentStatusQuery(
    { sessionId }, { skip: !valid, refetchOnMountOrArgChange: true }
  );
  const payment = currentData?.data;
  const confirmed = valid && payment?.paid === true && !!payment.bookingId;

  useEffect(() => {
    if (!confirmed) return;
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
  }, [router, confirmed]);

  if (!confirmed) {
    return (
      <main className="min-h-screen grid place-items-center p-6 text-center text-[#235C47]">
        <div className="max-w-md space-y-5">
          <h1 role="status" className="text-3xl font-bold">
            {isFetching ? "Checking your payment…" : "Payment not verified"}
          </h1>
          {!isFetching && (
            <>
              <p>Check your bookings before paying again. If you were charged, contact us with your receipt.</p>
              {valid && <button onClick={() => refetch()} className="rounded-xl bg-[#235C47] text-white px-5 py-3">Check again</button>}
              <Link className="block underline" href="/buyer/bookings">View bookings</Link>
            </>
          )}
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFFFF] flex items-center justify-center p-4">
      <div className="max-w-2xl w-full text-center">
        {/* Success Icon */}
        <div className="mx-auto flex items-center justify-center mb-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-[#F9F7F6] flex items-center justify-center mx-auto">
              <svg
                className="w-12 h-12 text-[#235C47]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 13l4 4L19 7"
                ></path>
              </svg>
            </div>
            <div className="absolute -top-1 -right-1 w-8 h-8 rounded-full bg-[#235C47] flex items-center justify-center animate-ping opacity-20">
              <div className="w-6 h-6 rounded-full bg-[#235C47]"></div>
            </div>
          </div>
        </div>

        {/* Title */}
        <h1 className="text-4xl md:text-5xl font-bold text-[#235C47] mb-4">
          Booking Confirmed!
        </h1>

        {/* Message */}
        <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
          Thank you for your booking. We received your advance payment.
        </p>

        {/* Booking Details Card */}
        <div className="bg-[#F9F7F6] rounded-xl p-6 mb-8 text-left max-w-md mx-auto">
          <h2 className="text-xl font-semibold text-[#235C47] mb-4">
            Booking Summary
          </h2>
          <div className="space-y-3">
            <div className="flex justify-between">
              <span className="text-gray-600">Booking ID:</span>
              <span className="font-medium">{payment.bookingId}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Date:</span>
              <span className="font-medium">
                {new Date(payment.paidAt).toLocaleDateString()}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Status:</span>
              <span className="font-medium text-green-600">{payment.status === "completed" ? "Completed" : "Confirmed"}</span>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="px-8 py-3 bg-[#235C47] text-white font-medium rounded-lg hover:bg-opacity-90 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-[#235C47] focus:ring-opacity-50"
          >
            Go Home
          </Link>
          <Link
            href="/buyer/bookings"
            className="px-8 py-3 bg-[#F9F7F6] text-[#235C47] font-medium rounded-lg hover:bg-opacity-80 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-[#235C47] focus:ring-opacity-50"
          >
            View Bookings
          </Link>
        </div>

        {/* Countdown Timer */}
        <p className="mt-6 text-gray-500 text-sm">
          Redirecting to home in{" "}
          <span className="font-medium text-[#235C47]">{countdown}</span>{" "}
          seconds...
        </p>
      </div>
    </div>
  );
}