"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

function SearchComponent() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q");
  const username = searchParams.get("username");

  if (query) {
    return <div>Search query: {query}</div>;
  }

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <main className="flex flex-1 items-center justify-center p-4 sm:p-6">
        <div className="mx-auto max-w-4xl text-center">
          <h1 className="mb-6 font-headline text-3xl font-bold tracking-tighter md:text-4xl">
            Welcome to Swap Hub, {username || "User"}!
          </h1>
        </div>
      </main>
    </div>
  );
}

export default function HomePage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SearchComponent />
    </Suspense>
  );
}
