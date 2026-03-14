"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Home,
  Users,
  Briefcase,
  TrendingUp,
  Settings,
  PanelLeft,
  ChevronDown,
  ChevronUp,
  UserRoundCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { useDispatch, useSelector } from "react-redux";
import { getImageUrl } from "@/redux/getBaseUrl";
import { RootState } from "@/redux/store";
import { Button } from "./ui/button";
import { toast } from "sonner";

import Cookies from "universal-cookie";
import { clearAuth } from "@/redux/slices/authSlice";

type NavItem = {
  label: string;
  href?: string;
  icon: React.ElementType;
  submenu?: { label: string; href: string }[];
};

const navItems: NavItem[] = [
  { label: "Overview", href: "/dashboard/overview", icon: Home },
  {
    label: "Users",
    icon: Users,
    submenu: [
      { label: "User List", href: "/dashboard/users/list" },
      { label: "Users Approvals", href: "/dashboard/users/approvals" },
    ],
  },
  {
    label: "Raffles",
    icon: Briefcase,
    submenu: [
      { label: "System Raffles", href: "/dashboard/raffles/system" },
      { label: "Community Raffles", href: "/dashboard/raffles/community" },
      { label: "Approval", href: "/dashboard/raffles/approval" },
    ],
  },
  { label: "Earnings", href: "/dashboard/earnings", icon: TrendingUp },
  {
    label: "Subscription",
    href: "/dashboard/subscription",
    icon: UserRoundCheck,
  },
  { label: "Profile Settings", href: "/dashboard/settings", icon: Settings },
];

export function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const userInfo = useSelector((state: RootState) => state.auth.userInfo);
  const imageUrl = getImageUrl(userInfo?.profileImage);
  const router = useRouter();
  const dispatch = useDispatch();
  const cookies = new Cookies();

  const pathname = usePathname();

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const isSectionActive = (item: NavItem) => {
    if (item.submenu) {
      return item.submenu.some((sub) => isActive(sub.href));
    }
    return item.href ? isActive(item.href) : false;
  };

  const toggleExpand = (label: string) => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);
      if (newSet.has(label)) {
        newSet.delete(label);
      } else {
        newSet.add(label);
      }
      return newSet;
    });
  };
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
    <>
      <div
        className={cn(
          "fixed left-0 top-0 h-screen bg-[var(--main-bg)] border-r border-[var(--secondary-bg)] transition-all duration-300 z-40 flex flex-col",
          collapsed ? "w-16" : "w-64",
        )}
      >
        {/* Header */}
        <div className="p-4 border-b border-[var(--secondary-bg)] h-16 flex items-center justify-between">
          {!collapsed && (
            <Link href="/dashboard/overview">
              <h1 className="text-2xl font-bold text-[var(--highlight)]">
                WAXI
              </h1>
            </Link>
          )}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={cn(
              "p-2 hover:bg-[var(--secondary-bg)] rounded-lg transition-colors",
              collapsed && "mx-auto",
            )}
            aria-label="Toggle sidebar"
          >
            <PanelLeft className="w-5 h-5 text-[var(--secondary-text)]" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const hasSubmenu = !!item.submenu;
            const isExpanded = expandedItems.has(item.label);
            const isActiveSection = isSectionActive(item);
            const showHighlight = isActiveSection || isExpanded;

            if (collapsed) {
              return (
                <DropdownMenu key={item.label}>
                  <DropdownMenuTrigger asChild>
                    <div
                      className={cn(
                        "flex items-center justify-center h-10 w-10 rounded-lg cursor-pointer transition-colors mx-auto",
                        showHighlight
                          ? "bg-[var(--secondary-bg)] text-[var(--highlight)]"
                          : "text-[var(--secondary-text)] hover:bg-[var(--secondary-bg)]",
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                    </div>
                  </DropdownMenuTrigger>

                  <DropdownMenuContent side="right" className="w-56 ml-1">
                    {item.href ? (
                      <DropdownMenuItem asChild>
                        <Link
                          href={item.href}
                          className="flex items-center gap-2 font-medium"
                        >
                          <item.icon className="w-4 h-4" />
                          {item.label}
                        </Link>
                      </DropdownMenuItem>
                    ) : (
                      <div className="px-2 py-1.5 text-sm font-medium text-muted-foreground">
                        {item.label}
                      </div>
                    )}

                    {hasSubmenu && (
                      <>
                        {item.href && (
                          <div className="h-px bg-border my-1 mx-2" />
                        )}
                        {item.submenu?.map((sub) => (
                          <DropdownMenuItem key={sub.href} asChild>
                            <Link
                              href={sub.href}
                              className={cn(
                                "pl-8",
                                isActive(sub.href) &&
                                  "text-[var(--highlight)] font-medium",
                              )}
                            >
                              {sub.label}
                            </Link>
                          </DropdownMenuItem>
                        ))}
                      </>
                    )}
                  </DropdownMenuContent>
                </DropdownMenu>
              );
            }

            // ─── Expanded mode ────────────────────────────────────────
            const rowContent = (
              <div
                className={cn(
                  "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all cursor-pointer",
                  showHighlight
                    ? "bg-[var(--secondary-bg)] text-[var(--highlight)]"
                    : "text-[var(--secondary-text)] hover:bg-[var(--secondary-bg)]",
                )}
                onClick={() => {
                  if (hasSubmenu) {
                    toggleExpand(item.label);
                  }
                  // If it has href and no submenu → normal navigation will happen via <Link>
                }}
              >
                <item.icon className="w-5 h-5 flex-shrink-0" />
                <span className="text-sm font-medium flex-1">{item.label}</span>
                {hasSubmenu && (
                  <ChevronDown
                    className={cn(
                      "w-4 h-4 transition-transform duration-200",
                      isExpanded && "rotate-180",
                    )}
                  />
                )}
              </div>
            );

            return (
              <div key={item.label}>
                {item.href && !hasSubmenu ? (
                  <Link href={item.href}>{rowContent}</Link>
                ) : (
                  rowContent
                )}

                {/* Submenu */}
                {hasSubmenu && isExpanded && (
                  <div className="ml-6 mt-1 space-y-1">
                    {item.submenu?.map((sub) => (
                      <Link key={sub.href} href={sub.href}>
                        <div
                          className={cn(
                            "px-3 py-2 rounded-lg text-sm transition-colors",
                            isActive(sub.href)
                              ? "text-[var(--highlight)] font-medium bg-[var(--secondary-bg)]/60"
                              : "text-[var(--secondary-text)] hover:bg-[var(--secondary-bg)]",
                          )}
                        >
                          {sub.label}
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* User */}
        <div className="p-4 border-t border-[#E5E5E5]">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="h-12 w-full justify-between px-2 hover:bg-[#EFEFEF]"
              >
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10  ring-1 ring-gray-200">
                    <AvatarImage src={imageUrl} className="object-cover" />
                    <AvatarFallback className="bg-white text-black">
                      {userInfo?.fullName?.slice(0, 2) || "A"}
                    </AvatarFallback>
                  </Avatar>

                  <div className="flex flex-col leading-none">
                    <p className="text-sm font-semibold text-[#060709]">
                      Admin
                    </p>
                    <p className="text-xs text-[#6B7280] truncate max-w-[120px]">
                      {userInfo?.email || "admin@example.com"}
                    </p>
                  </div>
                </div>

                <ChevronUp className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>

            <DropdownMenuContent
              align="end"
              sideOffset={8}
              className="w-[var(--radix-dropdown-menu-trigger-width)]"
            >
              <DropdownMenuItem
                className="text-destructive"
                onClick={handleLogout}
              >
                Sign Out
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>

      <div
        className={cn(
          "transition-all duration-300",
          collapsed ? "ml-16" : "ml-64",
        )}
      />
    </>
  );
}
