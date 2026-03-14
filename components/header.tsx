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
import { useDispatch, useSelector } from "react-redux";
import { getImageUrl } from "@/redux/getBaseUrl";
import { RootState } from "@/redux/store";
import { toast } from "sonner";
import Cookies from "universal-cookie";
import { clearAuth } from "@/redux/slices/authSlice";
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
  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const imageUrl = getImageUrl(userInfo?.profileImage);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useDispatch();
  const cookies = new Cookies();
  const title = getPageTitle(pathname);
  // const handleLogout = () => {
  //   console.log("Logout clicked");
  //   router.push("/auth/login");

  // };
  const handleLogout = () => {
    const toastId = toast.loading("Signing out...");

    try {
      // Remove the cookie
      cookies.remove("waxi_dashboard_accessToken", { path: "/" });
      cookies.remove("waxi_dashboard_accessToken", { path: "/dashboard" });

      dispatch(clearAuth());

      // Redirect to login
      router.push("/auth/login");

      toast.success("Signed out successfully!", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      console.error("Signout Error:", error);
      toast.error("Error during signout", { id: toastId, duration: 2000 });
    }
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
              <AvatarImage src={imageUrl} className="object-cover" />
              <AvatarFallback className="bg-gradient-to-br from-orange-500 to-amber-600 text-white">
                {userInfo?.fullName?.slice(0, 2) || "A"}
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
            className="flex items-center gap-2 cursor-pointer text-destructive"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}
