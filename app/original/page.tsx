import type { Metadata } from "next";
import { WeddingApp } from "@/components/wedding-app";

export const metadata: Metadata = {
  title: "Original · Fatema & Mohammed",
  description: "The original envelope invitation for Fatema and Mohammed, 11 April 2027, Nashik.",
};

export default function OriginalPage() {
  return <WeddingApp />;
}
