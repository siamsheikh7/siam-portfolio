import type { Metadata } from "next";
import ContactPageClient from "./ContactPageClient";

export const metadata: Metadata = {
  title: "Contact | Siam Sheikh",
  description: "Get in touch with Siam Sheikh for projects, collaborations, and inquiries.",
};

export default function ContactPage() {
  return <ContactPageClient />;
}
