"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { House, ChevronsLeft } from "lucide-react";

export default function NotFound() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 w-full pt-20">
      <div className="max-w-lg w-full space-y-7 md:space-y-12 text-center">
        <div className="space-y-3 md:space-y-6">
          <p
            className="font-extrabold text-foreground"
            style={{ fontSize: "100px" }}
          >
            4<span className="text-primary">0</span>4
          </p>
          <div className="space-y-1 md:space-y-2">
            <p className="text-[18.75px] sm:text-3xl font-semibold text-foreground">
              Oops! Page not found
            </p>
            <p className="text-[11.5px] sm:text-lg text-muted-foreground">
              The page you are looking for might have been removed, had its name
              changed, or is temporarily unavailable.
            </p>
          </div>
        </div>
        <div className="flex flex-row justify-center gap-2 md:gap-4">
          <Link href="/" passHref>
            <button className="min-w-fit inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 outline-1 outline-border py-2 gap-2 transform transition-transform ease-in-out active:scale-95 group/button border-0 bg-gradient-to-bl from-gray-900 to-primary text-white hover:bg-[#4752c4] dark:hover:bg-primary h-[27.5px] lg:h-11 rounded-md px-5 lg:px-8 w-fit font-semibold">
              <span className="inline-flex items-center text-[8.75px] md:text-sm">
                <House className="mr-1 md:mr-2 h-3 md:h-5 w-3 md:w-5" />
                Home
              </span>
            </button>
          </Link>
          <button
            onClick={() => router.back()}
            className="min-w-fit inline-flex items-center justify-center whitespace-nowrap text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 outline-1 outline-border py-2 gap-2 transform transition-transform ease-in-out active:scale-95 group/button border-0 bg-gradient-to-bl from-gray-900 to-primary text-white hover:bg-[#4752c4] dark:hover:bg-primary h-[27.5px] lg:h-11 rounded-md px-5 lg:px-8 w-fit font-semibold"
          >
            <span className="inline-flex items-center text-[8.75px] md:text-sm">
              <ChevronsLeft className="mr-1 md:mr-2 h-3 md:h-5 w-3 md:w-5" />
              Go back
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
