"use client";

// Removed unused icon imports

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ChevronDown, Search } from "lucide-react";
import { useState } from "react";
import { useRoomsSystemListQuery } from "@/redux/api/adminApi";

const raffles = [
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Active",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Completed",
    winner: "Anthony Jacob",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Pending",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Scheduled",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Completed",
    winner: "Anthony Jacob",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Completed",
    winner: "Anthony Jacob",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Completed",
    winner: "Anthony Jacob",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Active",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Active",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Active",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Active",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    drawDates: "Jan 26, 2026 | 02:26",
    entryFee: "$10",
    participants: "10/10",
    status: "Active",
    winner: "-",
  },
];

export default function SystemRafflesPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [userType, setUserType] = useState("all");
  const [entryFee, setEntryFee] = useState("all");

  function cleanQueryParams(obj: Record<string, any>): Record<string, any> {
    return Object.fromEntries(
      Object.entries(obj).filter(([, value]) => value != null && value !== ""),
    );
  }

  const params = {
    page: currentPage,
    limit: rowsPerPage,
    ...(searchQuery && { searchTerm: searchQuery }),
    ...(userType !== "all" && { filter: userType }),
    ...(entryFee !== "all" && { entryFee: entryFee }),
    // ...(isMultiple !== "all" && { isMultiBooking: isMultiple }),
  };

  const { data, isLoading } = useRoomsSystemListQuery(cleanQueryParams(params));

  const allRooms = data?.data?.raffles || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">System Raffles</h1>
        {/* Search and Filter */}
        <div className="flex flex-col gap-4 md:flex-row ">
          {/* <div className="relative flex-1 md:max-w-md">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Search..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-10"
            />
          </div> */}

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="border-[#204A87] text-[#204A87] hover:bg-[#204A87]/5 capitalize bg-transparent"
              >
                {userType}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setUserType("all")}>
                All
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("open")}>
                Open
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("active")}>
                active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("drawing")}>
                Drawing
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("finalized")}>
                Finalized
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="border-[#204A87] text-[#204A87] hover:bg-[#204A87]/5 capitalize bg-transparent"
              >
                {entryFee}
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setEntryFee("all")}>
                All
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setEntryFee("1")}>
                $ 1
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setEntryFee("5")}>
                $ 5
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setEntryFee("10")}>
                $ 10
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setEntryFee("15")}>
                $ 15
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setEntryFee("20")}>
                $ 20
              </DropdownMenuItem>

              <DropdownMenuItem onClick={() => setEntryFee("30")}>
                $ 30
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {/* <div className="flex justify-end">
          <Button className="bg-[#204A87] text-white hover:bg-[#204A87]/90">
            Create New Raffle
          </Button>
        </div> */}

        {/* Table */}
        <div className="rounded-lg border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-foreground">ID</TableHead>
                  <TableHead className="text-foreground">Prize</TableHead>
                  <TableHead className="text-foreground">Draw Dates</TableHead>
                  <TableHead className="text-foreground">Entry Fee</TableHead>
                  <TableHead className="text-foreground">
                    Participants
                  </TableHead>
                  <TableHead className="text-foreground">Status</TableHead>
                  <TableHead className="text-foreground">Winner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allRooms.map((raffle) => (
                  <TableRow key={raffle?._id} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {raffle?._id}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      $ {raffle?.accumulatedPrize}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle?.countdownEndsAt?.slice(0, 10)}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle?.entryFee ? "$" + raffle?.entryFee : "N/A"}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle?.totalParticipants}
                    </TableCell>
                    <TableCell>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          raffle.status === "Active"
                            ? "bg-[#22C55E]/10 text-[#22C55E]"
                            : raffle.status === "Completed"
                              ? "bg-[#2563EB]/10 text-[#2563EB]"
                              : raffle.status === "Pending"
                                ? "bg-[#F59E0B]/10 text-[#F59E0B]"
                                : "bg-[#8B5CF6]/10 text-[#8B5CF6]"
                        }`}
                      >
                        {raffle?.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle?.winners
                        .map((winner) => winner?.userId?.fullName)
                        .join(", ") || "N/A"}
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
    </div>
  );
}
