"use client";

import { useState } from "react";
import { Search, Eye, ChevronDown } from "lucide-react";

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
import { useComplaintAllQuery, useUsersListQuery } from "@/redux/api/adminApi";
import { ComplaintDetailsModal } from "@/components/complaint-details-modal";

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

export default function ComplaintsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);

  const [searchQuery, setSearchQuery] = useState("");
  const [complaintType, setcomplaintType] = useState("all");
  const [complaintStatus, setComplaintStatus] = useState("all");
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
    ...(complaintType !== "all" && { type: complaintType }),
    ...(complaintStatus !== "all" && {
      status: complaintStatus,
    }),
  };

  const { data, isLoading } = useComplaintAllQuery(cleanQueryParams(params));

  const allComplaints = data?.data?.result || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  return (
    <div>
      {/* <Header title="User List" /> */}

      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Complaints</h1>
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
                variant="default"
                className=" text-white hover:bg-primary/90 bg-primary capitalize"
              >
                {complaintType === "all" ? "Type" : complaintType}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setcomplaintType("all")}>
                All
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setcomplaintType("claim")}>
                Claim
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setcomplaintType("complaint")}>
                Complaint
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className=" text-white hover:bg-primary/90 bg-primary capitalize"
              >
                {complaintStatus === "all" ? "Status" : complaintStatus}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setComplaintStatus("all")}>
                All
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setComplaintStatus("open")}>
                Open
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setComplaintStatus("solved")}>
                Solved
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setComplaintStatus("progress")}>
                Progress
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
                  <TableHead className="text-foreground">Case ID</TableHead>
                  <TableHead className="text-foreground">Full Name</TableHead>
                  <TableHead className="text-foreground">Email</TableHead>
                  <TableHead className="text-foreground">Country</TableHead>
                  <TableHead className="text-foreground">
                    City / District
                  </TableHead>
                  <TableHead className="text-foreground">Phone</TableHead>
                  <TableHead className="text-foreground">Type</TableHead>
                  <TableHead className="text-foreground">
                    Document Type
                  </TableHead>
                  <TableHead className="text-right text-foreground">
                    Reg Date
                  </TableHead>
                  <TableHead className="text-right text-foreground">
                    ID No
                  </TableHead>
                  <TableHead className="text-right text-foreground">
                    Status
                  </TableHead>
                  <TableHead className="text-right text-foreground">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allComplaints.map((user) => (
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
                      {user?.country}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.city}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.phone?.phoneCode}
                      {user?.phone?.phoneNumber}
                    </TableCell>
                    <TableCell className="text-sm text-foreground capitalize">

                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          user?.type === "claim"
                            ? "bg-[#22C55E]/10 text-[#22C55E]"
                            : user?.type === "complaint"
                              ? "bg-[#2563EB]/10 text-[#2563EB]"
                              : "bg-[#8B5CF6]/10 text-[#8B5CF6]"
                        }`}
                      >
                        {user?.type}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.documentType}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.registrationDate?.slice(0, 10)}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {user?.idNo}
                    </TableCell>
                    <TableCell className="text-sm text-foreground capitalize">
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          user?.status === "open"
                            ? "bg-[#22C55E]/10 text-[#22C55E]"
                            : user?.status === "solved"
                              ? "bg-[#2563EB]/10 text-[#2563EB]"
                              : user?.status === "progress"
                                ? "bg-[#F59E0B]/10 text-[#F59E0B]"
                                : "bg-[#8B5CF6]/10 text-[#8B5CF6]"
                        }`}
                      >
                        {user?.status}
                      </span>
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
        <ComplaintDetailsModal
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
