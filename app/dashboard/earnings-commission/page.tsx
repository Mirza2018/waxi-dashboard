"use client";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Input } from "@/components/ui/input";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { ChevronDown, Search } from "lucide-react";
import { useEarningsListQuery } from "@/redux/api/adminApi";

const transactionData = [
  {
    id: "TXN001",
    type: "Subscription",
    userName: "Nina Collin",
    amount: "+$250",
    date: "2025-01-14",
    status: "Completed",
  },
  {
    id: "TXN002",
    type: "Subscription",
    userName: "Nina Collin",
    amount: "+$50",
    date: "2025-01-14",
    status: "Completed",
  },
  {
    id: "TXN003",
    type: "Commission",
    userName: "Nina Collin",
    amount: "+$1000",
    date: "2025-01-13",
    status: "Pending",
  },
  {
    id: "TXN004",
    type: "Commission",
    userName: "Nina Collin",
    amount: "+$99",
    date: "2025-01-13",
    status: "Completed",
  },
  {
    id: "TXN005",
    type: "Commission",
    userName: "Nina Collin",
    amount: "+$500",
    date: "2025-01-12",
    status: "Completed",
  },
];
const COLORS = ["#204A87", "#8B5CF6", "#2563EB", "#F59E0B"];
export default function EarningsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [type, setType] = useState("subscription");
  function cleanQueryParams(obj: Record<string, any>): Record<string, any> {
    return Object.fromEntries(
      Object.entries(obj).filter(([, value]) => value != null && value !== ""),
    );
  }

  const params = {
    page: currentPage,
    limit: rowsPerPage,
    // ...(searchQuery && { searchTerm: searchQuery }),
    // ...(isMultiple !== "all" && { isMultiBooking: isMultiple }),
  };

  const { data, isLoading } = useEarningsListQuery(
    cleanQueryParams({ params: params, type: "commission" }),
  );

  const allEarnings = data?.data?.result || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Earnings commission</h1>
        {/* Search and Filter */}

        {/* Transactions */}
        <div className="rounded-lg border border-border bg-white shadow-sm">
          <div className="border-b border-border px-6 py-4">
            <h3 className="text-lg font-semibold text-foreground">
              Recent Transactions
            </h3>
          </div>
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-foreground">ID</TableHead>
                  <TableHead className="text-foreground">RoomType</TableHead>
                  <TableHead className="text-foreground">Prize Type</TableHead>
                  <TableHead className="text-foreground">Status</TableHead>
                  <TableHead className="text-foreground">Entry Fee</TableHead>
                  <TableHead className="text-foreground">
                    Adin CommissionAmount
                  </TableHead>
                  <TableHead className="text-foreground">
                    Adin CommissionAmount Rate
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allEarnings?.map((transaction) => (
                  <TableRow
                    key={transaction?._id}
                    className="hover:bg-[#FAFAFA]"
                  >
                    <TableCell className="text-sm text-foreground">
                      {transaction?._id}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {transaction?.roomType}
                    </TableCell>
                    <TableCell className={`text-sm font-medium `}>
                      {transaction?.prizeType}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {transaction?.status}
                    </TableCell>

                    <TableCell className="text-sm text-foreground">
                      {transaction?.entryFee ? "$" + transaction?.entryFee : "-"}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {transaction?.waxiCommissionAmount ? "$" + transaction?.waxiCommissionAmount : "-"}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {transaction?.waxiCommissionRate * 100}%
                    </TableCell>
                    {/* <TableCell>
                      <span
                        className={`inline-block rounded-full px-3 py-1 text-xs font-medium ${
                          transaction.status === "Completed"
                            ? "bg-[#22C55E]/10 text-[#22C55E]"
                            : "bg-[#F59E0B]/10 text-[#F59E0B]"
                        }`}
                      >
                        {transaction.status}
                      </span>
                    </TableCell> */}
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
