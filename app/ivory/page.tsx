import type { Metadata } from "next";
import { IvoryInvite } from "@/components/designs/ivory";

export const metadata: Metadata = {
  title: "Ivory · Fatema & Mohammed",
  description: "A light ivory invitation for Fatema and Mohammed, 10 April 2027, Nashik.",
};

export default function IvoryPage() {
  return <IvoryInvite />;
}
