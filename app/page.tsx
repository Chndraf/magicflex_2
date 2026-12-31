import type { Metadata } from "next";
import { Landing } from "@/components/landing";
import schema from "@/lib/landing-schema.json";
import "./landing.css";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }} />
      <Landing />
    </>
  );
}
