import type { Metadata } from "next";
import { BlushInvite } from "@/components/designs/blush";

export const metadata: Metadata = {
  title: "Blush · Fatema & Mohammed",
  description: "A light blush invitation for Fatema and Mohammed, 10 April 2027, Nashik.",
};

export default function BlushPage() {
  return <BlushInvite />;
}
