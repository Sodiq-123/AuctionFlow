"use client";

import Link from "next/link";
import { EmptyState } from "@/components/ui";

export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <EmptyState icon={<span className="text-3xl">⚡</span>} title="This page hit a problem" body="Your coins are safe: they live on Base, not on this site.">
      <button onClick={reset} className="btn btn-blue h-12 px-6">
        Try again
      </button>
      <Link href="/" className="btn btn-white h-12 px-6">
        Explore coins
      </Link>
    </EmptyState>
  );
}
