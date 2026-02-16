"use client";

import { useState } from "react";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, User, Edit } from "lucide-react";
import { usePathname, useRouter } from "next/navigation";
import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
function getPageTitle(pathname: string): string {
  const segments = pathname.split("/").filter(Boolean);

  if (segments.length === 0 || pathname === "/") return "Overview";
  if (pathname === "/dashboard") return "Overview";
  if (pathname === "/dashboard/users") return "Users";

  // Handle nested routes like /dashboard/categories/events
  if (segments.length >= 3) {
    const parent = segments[1];
    const child = segments[2];
    return `${parent.charAt(0).toUpperCase() + parent.slice(1)} > ${child.charAt(0).toUpperCase() + child.slice(1)}`;
  }

  // Default: capitalize the last segment
  const lastSegment = segments[segments.length - 1];
  return lastSegment.charAt(0).toUpperCase() + lastSegment.slice(1);
}

export function Header() {
  const [profileOpen, setProfileOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const title = getPageTitle(pathname);
    const handleLogout = () => {
      console.log("Logout clicked");
      router.push("/auth/login");
     
    };
  return (
    <header className="sticky top-0 bg-white border-b border-[var(--secondary-bg)] h-16 flex items-center justify-between px-6 z-30">
      <h1 className="text-xl font-semibold text-[var(--secondary-text)]">
        {title}
      </h1>

      {/* Profile Menu */}
      <DropdownMenu open={profileOpen} onOpenChange={setProfileOpen}>
        {/* Trigger */}
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity">
            <Avatar className="">
              <AvatarImage
                src="/portrait-man-cartoon-style.jpg"
                className="object-cover"
              />
              <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-600 text-white">
                T
              </AvatarFallback>
            </Avatar>
          </button>
        </DropdownMenuTrigger>

        {/* Content */}
        <DropdownMenuContent align="end" className="w-48">
          {/* Edit Profile Link */}
          <DropdownMenuItem asChild>
            <Link
              href="/dashboard/settings"
              className="flex items-center gap-2 cursor-pointer"
            >
              <Edit className="w-4 h-4" />
              <span>Edit Profile</span>
            </Link>
          </DropdownMenuItem>

          {/* Logout Button */}
          <DropdownMenuItem
            onClick={handleLogout}
            className="flex items-center gap-2 cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
