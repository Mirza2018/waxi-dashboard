"use client";

// Removed unused icon imports
import { Header } from "@/components/header";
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

const raffles = [
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Active",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Completed",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "Anthony Jacob",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Pending",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Scheduled",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Completed",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "Anthony Jacob",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Completed",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "Anthony Jacob",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Completed",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "Anthony Jacob",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Active",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Active",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Active",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Active",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "-",
  },
  {
    id: 2345,
    prize: "$1000",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    status: "Active",
    drawDates: "Jan 26, 2026 | 02:26",
    participants: "10/10",
    winner: "-",
  },
];

export default function CommunityRafflesPage() {
    const [searchQuery, setSearchQuery] = useState("");
    const [currentPage, setCurrentPage] = useState(1);
    const [userType, setUserType] = useState("all");
  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Community Raffles</h1>
        {/* Search and Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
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
          </div>

          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                className="border-[#204A87] text-[#204A87] hover:bg-[#204A87]/5 bg-transparent"
              >
                Status
                <ChevronDown className="ml-2 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuItem onClick={() => setUserType("all")}>
                All
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("Active")}>
                Active
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("Completed")}>
                Completed
              </DropdownMenuItem>
              <DropdownMenuItem onClick={() => setUserType("Pending")}>
                Pending
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        {/* <div className="flex justify-end">
          <Button className="bg-[#204A87] text-white hover:bg-[#204A87]/90">
            Approve New Raffle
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
                  <TableHead className="text-foreground">Created By</TableHead>
                  <TableHead className="text-foreground">Entry Fee</TableHead>
                  <TableHead className="text-foreground">Status</TableHead>
                  <TableHead className="text-foreground">Draw Dates</TableHead>
                  <TableHead className="text-foreground">
                    Participants
                  </TableHead>
                  <TableHead className="text-foreground">Winner</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {raffles.map((raffle, idx) => (
                  <TableRow key={idx} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {raffle.id}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle.prize}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle.createdBy}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle.entryFee}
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
                        {raffle.status}
                      </span>
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle.drawDates}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle.participants}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle.winner}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </div>
      </div>
    </div>
  );
}
