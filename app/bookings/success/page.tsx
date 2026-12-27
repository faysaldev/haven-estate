import type { Metadata } from "next";
import BookingSuccessContent from "./BookingSuccessContent";

export const metadata: Metadata = { title: "Your booking payment", robots: { index: false } };

type Props = { searchParams: Promise<{ session_id?: string | string[] }> };

export default async function BookingSuccessPage({ searchParams }: Props) {
  const { session_id: id } = await searchParams;
  const sessionId = typeof id === "string" && /^cs_[a-zA-Z0-9_]+$/.test(id) ? id : undefined;
  return <BookingSuccessContent sessionId={sessionId} />;
}
