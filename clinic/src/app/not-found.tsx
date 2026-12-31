import type { Metadata } from "next";
import Link from "next/link";
import { ServiceTooth } from "@/components/service-tooth";

export const metadata: Metadata = { title: "Page not found", alternates: { canonical: null } };

export default function NotFound() {
  return (
    <main className="flex min-h-svh items-center bg-bright">
      <div className="container-page py-16">
        <ServiceTooth serviceId="children" className="size-32" />
        <h1 className="heading-section mt-6">There is a gap here</h1>
        <p className="mt-4 text-xl">This page does not exist. The address may be wrong.</p>
        <Link href="/" className="button-primary mt-8">
          Go to the home page
        </Link>
      </div>
    </main>
  );
}
