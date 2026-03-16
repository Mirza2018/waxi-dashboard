"use client";

import { useState } from "react";
import { Search, Eye, ChevronDown } from "lucide-react";
import { Header } from "@/components/header";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { UserDetailsModal } from "@/components/user-details-modal";
import { useUsersListQuery } from "@/redux/api/adminApi";

const users = [
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 23,
    country: "Peru",
    earnings: "$100",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Thomas De Smet",
    email: "220thomas.desmet@mail.be",
    type: "Pro",
    raffles: 24,
    country: "USA",
    earnings: "$200",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 25,
    country: "Canada",
    earnings: "$300",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 26,
    country: "Mexico",
    earnings: "$400",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 27,
    country: "Brazil",
    earnings: "$500",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 28,
    country: "Argentina",
    earnings: "$600",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 29,
    country: "Colombia",
    earnings: "$700",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 30,
    country: "Chile",
    earnings: "$800",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 30,
    country: "Chile",
    earnings: "$800",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 30,
    country: "Chile",
    earnings: "$800",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 30,
    country: "Chile",
    earnings: "$800",
    joinDate: "11/22/2025",
  },
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    type: "Free",
    raffles: 30,
    country: "Chile",
    earnings: "$800",
    joinDate: "11/22/2025",
  },
];

export default function UserListPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  const [searchQuery, setSearchQuery] = useState("");
  const [userType, setUserType] = useState("all");
  const [selectedUser, setSelectedUser] = useState<(typeof users)[0] | null>(
    null,
  );

  function cleanQueryParams(obj: Record<string, any>): Record<string, any> {
    return Object.fromEntries(
      Object.entries(obj).filter(([, value]) => value != null && value !== ""),
    );
  }

  const params = {
    page: currentPage,
    limit: rowsPerPage,
    ...(searchQuery && { searchTerm: searchQuery }),
    ...(userType !== "all" && { hasActiveSubscription: userType }),
    // ...(isMultiple !== "all" && { isMultiBooking: isMultiple }),
  };

  const { data, isLoading } = useUsersListQuery(cleanQueryParams(params));

  const allUsers = data?.data?.users || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = userType === "all" || user.type === userType;
    return matchesSearch && matchesType;
  });

  // const totalPages = Math.ceil(filteredUsers.length / rowsPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * rowsPerPage,
    currentPage * rowsPerPage,
  );

  return (
    <div>
      {/* <Header title="User List" /> */}

      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">User List</h1>
        {/* Search and Filter */}
        <div className="flex gap-4 flex-wrap">
          <div className="relative max-w-sm md:w-96 ">
            <Search
              // value={searchQuery}
              // onChange={(e) => {
              //   setSearchQuery(e.target.value);
              //   setCurrentPage(1);
              // }}
              className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground"
            />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10 border-primary/50"
            />
          </div>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className=" text-white hover:bg-primary/90 bg-primary capitalize"
              >
                {userType === "all"
                  ? "All Users"
                  : userType === "false"
                    ? "Free"
                    : "Pro"}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setUserType("all")}>
                All Users
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("false")}>
                Free
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("true")}>
                Pro
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>

        {/* Table */}
        <div className="rounded-lg border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-foreground">ID</TableHead>
                  <TableHead className="text-foreground">Full Name</TableHead>
                  <TableHead className="text-foreground">Email</TableHead>
                  <TableHead className="text-foreground">User Type</TableHead>
                  <TableHead className="text-foreground">
                    Raffle Created
                  </TableHead>
                  <TableHead className="text-foreground">Country</TableHead>
                  <TableHead className="text-foreground">Earnings</TableHead>
                  <TableHead className="text-foreground">Join Date</TableHead>
                  <TableHead className="text-right text-foreground">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allUsers.map((user) => (
                  <TableRow key={user?.id} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {user?._id}
                    </TableCell>
                    <TableCell className="text-sm text-foreground capitalize">
                      {user?.fullName}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.email}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.hasActiveSubscription ? "Pro" : "Free"}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.totalRaffleCreated || 0}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.address?.country || "N/A"}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.totalPrizeWon ? "$" + user?.totalPrizeWon : 0}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.createdAt.slice(0, 10)}
                    </TableCell>
                    <TableCell className="text-right">
                      <button
                        onClick={() => {
                          setSelectedUser(user);
                          setIsModalOpen(true);
                        }}
                        className="rounded-lg p-2 text-[#204A87] hover:bg-[#204A87]/10"
                      >
                        <Eye className="h-5 w-5" />
                      </button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-between border-t border-border px-6 py-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Rows per page
              </span>
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="sm">
                    {rowsPerPage}
                    <ChevronDown className="ml-2 h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="start">
                  <DropdownMenuItem
                    onClick={() => {
                      setRowsPerPage(8);
                      setCurrentPage(1);
                    }}
                  >
                    8
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      setRowsPerPage(12);
                      setCurrentPage(1);
                    }}
                  >
                    12
                  </DropdownMenuItem>
                  <DropdownMenuItem
                    onClick={() => {
                      setRowsPerPage(24);
                      setCurrentPage(1);
                    }}
                  >
                    24
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">
                Page {currentPage} of {totalPages}
              </span>
              <div className="flex gap-1">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(1)}
                  disabled={currentPage === 1}
                >
                  {"<<"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                  disabled={currentPage === 1}
                >
                  {"<"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() =>
                    setCurrentPage(Math.min(totalPages, currentPage + 1))
                  }
                  disabled={currentPage === totalPages}
                >
                  {">"}
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage(totalPages)}
                  disabled={currentPage === totalPages}
                >
                  {">>"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* User Details Modal */}
      {selectedUser && (
        <UserDetailsModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedUser(null);
          }}
          user={selectedUser}
        />
      )}
    </div>
  );
}
