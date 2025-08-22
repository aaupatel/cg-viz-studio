"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, Compass, ShoppingCart, UserCircle } from "lucide-react";
import { ReactNode } from "react";
import { useTheme } from "@/hooks/useTheme";

const BottomNavItem = ({
  href,
  icon,
  children,
}: {
  href: string;
  icon: ReactNode;
  children: ReactNode;
}) => {
  const pathname = usePathname();
  const isActive = pathname === href;

  return (
    <Link
      href={href}
      className={`relative flex flex-col items-center justify-center self-center group w-full h-full text-xs font-medium transition-colors ${
        isActive
          ? "text-blue-600 dark:text-green-500"
          : "text-muted-foreground hover:text-blue-600 dark:hover:text-green-500"
      }`}
    >
      {icon}
      <span>{children}</span>
    </Link>
  );
};

export default function BottomNavigation() {
  const { theme } = useTheme();
  return (
    <div
      className={`lg:hidden fixed z-[999] w-full h-14 left-0 bottom-0 bg-background border-border
      ${theme === "dark" ? "bg-[#171717]" : "bg-white"}
    `}
    >
      <div className="h-full w-full inline-flex justify-evenly items-center mx-auto">
        <BottomNavItem href="/" icon={<Home className="w-6 h-fit mb-1" />}>
          Home
        </BottomNavItem>
        <BottomNavItem
          href="/search"
          icon={<Compass className="w-6 h-fit mb-1" />}
        >
          Explore
        </BottomNavItem>
        <BottomNavItem
          href="/cart"
          icon={<ShoppingCart className="w-6 h-fit mb-1" />}
        >
          Cart
        </BottomNavItem>
        <BottomNavItem
          href="/my-account"
          icon={<UserCircle className="w-6 h-fit mb-1" />}
        >
          Profile
        </BottomNavItem>
      </div>
    </div>
  );
}
