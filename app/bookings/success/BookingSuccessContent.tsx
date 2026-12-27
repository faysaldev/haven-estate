"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import StatusPage from "@/src/components/Common/StatusPage";
import { CircleCheck } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useCheckPaymentStatusQuery } from "@/src/redux/features/Buyer/buyers";

export default function BookingSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const sessionId = searchParams.get("session_id");
  const [countdown, setCountdown] = useState(5);
  const valid = !!sessionId && /^cs_[a-zA-Z0-9_]+$/.test(sessionId);
  const { currentData, isFetching, refetch } = useCheckPaymentStatusQuery(
    { sessionId },
    { skip: !valid, refetchOnMountOrArgChange: true },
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
      <StatusPage>
        <div className="mx-auto max-w-md space-y-5">
          <h1 role="status" className="text-3xl font-bold">
            {isFetching ? "Checking your payment…" : "Payment not verified"}
          </h1>
          {!isFetching && (
            <>
              <p>
                Check your bookings before paying again. If you were charged, contact us with your
                receipt.
              </p>
              {valid && (
                <button
                  onClick={() => refetch()}
                  className="rounded-full bg-haven-action text-white px-5 py-3"
                >
                  Check again
                </button>
              )}
              <Link className="block underline" href="/buyer/bookings">
                View bookings
              </Link>
            </>
          )}
        </div>
      </StatusPage>
    );
  }

  return (
    <StatusPage>
      <CircleCheck size={65} strokeWidth={1.5} className="mx-auto mb-6 text-haven-action" />
      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-medium tracking-tighter text-haven-navy mb-4">
        Booking Confirmed!
      </h1>

      {/* Message */}
      <p className="text-lg text-gray-600 mb-8 max-w-md mx-auto">
        Thank you for your booking. We received your advance payment.
      </p>

      {/* Booking Details Card */}
      <div className="bg-haven-mist rounded-xl p-6 mb-8 text-left max-w-md mx-auto">
        <h2 className="text-xl font-semibold text-haven-navy mb-4">Booking Summary</h2>
        <div className="space-y-3">
          <div className="flex flex-wrap justify-between gap-2 wrap-anywhere">
            <span className="text-gray-600">Booking ID:</span>
            <span className="font-medium">{payment.bookingId}</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 wrap-anywhere">
            <span className="text-gray-600">Date:</span>
            <span className="font-medium">{new Date(payment.paidAt).toLocaleDateString()}</span>
          </div>
          <div className="flex flex-wrap justify-between gap-2 wrap-anywhere">
            <span className="text-gray-600">Status:</span>
            <span className="font-medium text-green-600">
              {payment.status === "completed" ? "Completed" : "Confirmed"}
            </span>
          </div>
        </div>
      </div>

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
