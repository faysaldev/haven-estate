"use client";

import Link from "next/link";
import { format } from "date-fns";
import { CircleAlert, CircleCheck, Clock, Loader2, LogIn } from "lucide-react";
import { Facts, ListingSummary } from "@/src/components/dashboard/inquiries";
import { fresh } from "@/src/components/leads/fields";
import { Button } from "@/src/components/ui/button";
import { useCheckPaymentStatusQuery } from "@/src/redux/features/Buyer/buyers";
import { apiError } from "@/src/utils/apiError";
import Outcome from "../Outcome";

const myBookings = <Button asChild variant="secondary" size="lg"><Link href="/buyer/bookings">My Bookings</Link></Button>;

export default function BookingSuccessContent({ sessionId = "" }: { sessionId?: string }) {
  const { currentData: payment, error, isFetching, refetch } = useCheckPaymentStatusQuery(sessionId, { skip: !sessionId, ...fresh });
  const checkAgain = <Button size="lg" onClick={() => refetch()}>Check again</Button>;
  const code = error && "status" in error ? error.status : undefined;

  if (!sessionId || code === 404) {
    return (
      <Outcome
        icon={CircleAlert} tone="warn" title="We could not find this payment"
        text="The link may be incomplete, the payment page may have expired, or the booking was made with another account. If you were charged, contact us with your receipt."
        actions={<>{myBookings}<Button asChild variant="outline" size="lg"><Link href="/contact">Contact us</Link></Button></>}
      />
    );
  }
  if (isFetching) {
    return <Outcome icon={Loader2} spin tone="plain" title="Checking your payment…" text="This takes a few seconds. Please keep this page open." />;
  }
  if (code === 401) {
    return (
      <Outcome
        icon={LogIn} tone="plain" title="Sign in to see your booking"
        text="Sign in with the account you booked with, then come back to this page and check again."
        actions={<><Button asChild size="lg"><a href="/auth/signin" target="_blank">Sign in</a></Button><Button variant="secondary" size="lg" onClick={() => refetch()}>Check again</Button></>}
      />
    );
  }
  if (!payment) {
    return (
      <Outcome
        icon={CircleAlert} tone="warn" title="We could not confirm your payment"
        text={<>{apiError(error, "We could not reach the server. Check your connection.")} Please do not pay again until you have checked My Bookings.</>}
        actions={<>{checkAgain}{myBookings}</>}
      />
    );
  }

  const { booking } = payment;
  if (!payment.paid) {
    return (
      <Outcome
        icon={Clock} tone="warn" title="Your payment is not complete"
        text="Stripe has not received your advance, so this property is not booked yet. If you just paid, wait a moment and check again."
        actions={<>{checkAgain}{booking?.property && (
          <Button asChild variant="secondary" size="lg"><Link href={"/listings/" + booking.property._id}>Back to the property</Link></Button>
        )}</>}
      >
        {booking && <ListingSummary listing={booking.property} />}
      </Outcome>
    );
  }
  return (
    <Outcome
      icon={CircleCheck} tone="good" title="Booking confirmed"
      text="Thank you. We received your advance payment. You can follow this booking any time in My Bookings."
      actions={<>
        <Button asChild size="lg"><Link href="/buyer/bookings">View My Bookings</Link></Button>
        <Button asChild variant="secondary" size="lg"><Link href="/listings">Browse properties</Link></Button>
      </>}
    >
      {booking && <ListingSummary listing={booking.property} />}
      <Facts
        items={[
          ...(booking ? [["Advance paid", "$" + booking.amount.toLocaleString()] as [string, string]] : []),
          ["Paid on", format(new Date(payment.paidAt), "d MMM yyyy, h:mm a")],
          ["Status", payment.status === "completed" ? "Completed" : "Confirmed"],
          ["Booking number", payment.bookingId],
        ]}
      />
    </Outcome>
  );
}
