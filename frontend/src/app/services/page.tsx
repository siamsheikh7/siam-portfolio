import type { Metadata } from "next";
import ServicesPageClient from "./ServicesPageClient";

export const metadata: Metadata = {
  title: "Services | Siam Sheikh",
  description: "Professional web development, full-stack, backend, UI/UX, and e-commerce services.",
};

export default function ServicesPage() {
  return <ServicesPageClient />;
}
