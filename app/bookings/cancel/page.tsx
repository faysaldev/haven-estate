import type { Metadata } from "next";
import Link from "next/link";
import { CircleX } from "lucide-react";
import { getProperty } from "@/lib/property";
import { ListingSummary } from "@/src/components/dashboard/inquiries";
import { Button } from "@/src/components/ui/button";
import Outcome from "../Outcome";

export const metadata: Metadata = { title: "Payment not completed", robots: { index: false } };

type Props = { searchParams: Promise<{ property?: string | string[] }> };

export default async function BookingCancelPage({ searchParams }: Props) {
  const { property: id } = await searchParams;
  const property = typeof id === "string" ? await getProperty(id) : null;
  return (
    <Outcome
      icon={CircleX} tone="warn" title="Payment not completed"
      text={<>
        You left the payment page, so your booking is not confirmed.
        {property && " We hold the property for you for about 30 minutes after you start paying. Choose Book Property again to finish."}
      </>}
      actions={<>
        <Button asChild size="lg">
          <Link href={property ? "/listings/" + property._id : "/listings"}>{property ? "Try again" : "Browse properties"}</Link>
        </Button>
        <Button asChild variant="secondary" size="lg"><Link href="/buyer/bookings">My Bookings</Link></Button>
      </>}
    >
      {property && <ListingSummary listing={property} />}
      <p className="text-center text-sm text-haven-muted">Already paid in another tab? Check My Bookings before you pay again.</p>
    </Outcome>
  );
}
