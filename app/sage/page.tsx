import type { Metadata } from "next";
import { SageInvite } from "@/components/designs/sage";

export const metadata: Metadata = {
  title: "Sage · Fatema & Mohammed",
  description: "A light sage invitation for Fatema and Mohammed, 11 April 2027, Nashik.",
};

export default function SagePage() {
  return <SageInvite />;
}
