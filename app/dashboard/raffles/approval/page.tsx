"use client";

import { useState } from "react";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ChevronDown, Search } from "lucide-react";
import {
  useRoomApproveMutation,
  useRoomRejectMutation,
  useRoomsPendingListQuery,
} from "@/redux/api/adminApi";
import { toast } from "sonner";

const pendingRaffles = [
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "PS5 Pro",
    type: "Goods",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "iPhone 16 Pro",
    type: "Goods",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
  {
    id: 2345,
    prize: "$1000",
    type: "Cash",
    createdBy: "Jacob Bell",
    entryFee: "$10",
    drawDates: "Jan 26, 2026 | 02:26",
    minParticipants: 5,
    maxParticipants: 20,
  },
];

export default function RaffleApprovalPage() {
  const [raffleApprove] = useRoomApproveMutation();
  const [raffleReject] = useRoomRejectMutation();

  const [searchQuery, setSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [priceType, setPriceType] = useState("all");

  function cleanQueryParams(obj: Record<string, any>): Record<string, any> {
    return Object.fromEntries(
      Object.entries(obj).filter(([, value]) => value != null && value !== ""),
    );
  }

  const params = {
    page: currentPage,
    limit: rowsPerPage,
    ...(searchQuery && { searchTerm: searchQuery }),
    ...(priceType !== "all" && { filter: priceType }),
    // ...(isMultiple !== "all" && { isMultiBooking: isMultiple }),
  };

  const { data, isLoading } = useRoomsPendingListQuery(
    cleanQueryParams(params),
  );

  const allRooms = data?.data?.raffles || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;

  const [confirmAction, setConfirmAction] = useState<{
    type: "accept" | "decline" | null;
    raffleId: number| string | null;
  }>({ type: null, raffleId: null }); 


  
  const handleAccept = async () => {
    const toastId = toast.loading("Accepting...");

    // Perform the accept action here
    try {
      const res = await raffleApprove(confirmAction?.raffleId).unwrap();
      console.log();
      toast.success(res?.message || "Raffles are approved successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.data?.err?.message ||
          "Something went wrong",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setConfirmAction({ type: null, raffleId: null });
      // toast.dismiss(toastId);
    }
  };

  const handleDecline = async () => {
    const toastId = toast.loading("Declining...");

    // Perform the accept action here
    try {
      const res = await raffleReject(confirmAction?.raffleId).unwrap();
      console.log();
      toast.success(
        res?.message ||
          "Raffles are declined successfully",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.data?.err?.message ||
          "Something went wrong",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setConfirmAction({ type: null, raffleId: null });
      // toast.dismiss(toastId);
    }
  };

  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Approvals</h1>
        {/* Search and Filter */}
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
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
              className="pl-10"
            />
          </div>
          <div className="flex gap-4">
            {/* <DropdownMenu>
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
                <DropdownMenuItem onClick={() => setUserType("Free")}>
                  Free
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setUserType("Pro")}>
                  Pro
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu> */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="border-[#204A87] text-[#204A87] hover:bg-[#204A87]/5 bg-transparent capitalize"
                >
                  {priceType === "all" ? "Status" : priceType}
                  <ChevronDown className="ml-2 h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem onClick={() => setPriceType("all")}>
                  All
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriceType("cash")}>
                  Cash
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setPriceType("goods")}>
                  Goods
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>{" "}
          </div>
        </div>
        {/* Table */}
        <div className="rounded-lg border border-border bg-white shadow-sm">
          <div className="overflow-x-auto">
            <Table>
              <TableHeader>
                <TableRow className="border-border hover:bg-transparent">
                  <TableHead className="text-foreground">ID</TableHead>
                  <TableHead className="text-foreground">Prize</TableHead>
                  <TableHead className="text-foreground">Type</TableHead>
                  <TableHead className="text-foreground">Created By</TableHead>
                  <TableHead className="text-foreground">Entry Fee</TableHead>
                  <TableHead className="text-foreground">Draw Dates</TableHead>
                  {/* <TableHead className="text-foreground">
                    Min Participants
                  </TableHead>
                  <TableHead className="text-foreground">
                    Max Participants
                  </TableHead> */}
                  <TableHead className="text-foreground">Action</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allRooms.map((raffle) => (
                  <TableRow key={raffle?._id} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {raffle?._id}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle?.fixedPrizeAmount
                        ? "$" + raffle?.fixedPrizeAmount
                        : "N/A"}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle?.prizeType}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle?.creatorId?.fullName}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle?.entryFee ? "$" + raffle?.entryFee : "N/A"}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle?.roomStartSchedule.slice(0, 10)}
                    </TableCell>
                    {/* <TableCell className="text-sm text-foreground">
                      {raffle.minParticipants}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {raffle.maxParticipants}
                    </TableCell> */}
                    <TableCell>
                      <div className="flex gap-2">
                        <Button
                          onClick={() =>
                            setConfirmAction({
                              type: "accept",
                              raffleId: raffle?._id,
                            })
                          }
                          className="bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
                        >
                          Accept
                        </Button>
                        <Button
                          onClick={() =>
                            setConfirmAction({
                              type: "decline",
                              raffleId: raffle?._id,
                            })
                          }
                          className="bg-[#F64A56] text-white hover:bg-[#F64A56]/90"
                        >
                          Decline
                        </Button>
                      </div>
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

      {/* Accept Confirmation Dialog */}
      <Dialog
        open={confirmAction.type === "accept"}
        onOpenChange={(open) => {
          if (!open) setConfirmAction({ type: null, raffleId: null });
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure to Accept this Draw?</DialogTitle>
          </DialogHeader>

          <div className="flex gap-3">
            <button
              onClick={() => setConfirmAction({ type: null, raffleId: null })}
              className="px-4 py-2 border rounded"
            >
              No
            </button>

            <button
              onClick={handleAccept}
              className="bg-[#22C55E] text-white px-4 py-2 rounded hover:bg-[#22C55E]/90"
            >
              Yes
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Decline Confirmation Dialog */}
      <Dialog
        open={confirmAction.type === "decline"}
        onOpenChange={(open) => {
          if (!open) setConfirmAction({ type: null, raffleId: null });
        }}
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure to Decline this Draw?</DialogTitle>
          </DialogHeader>

          <div className="flex gap-3">
            <button
              onClick={() => setConfirmAction({ type: null, raffleId: null })}
              className="px-4 py-2 border rounded"
            >
              No
            </button>

            <button
              onClick={handleDecline}
              className="bg-[#F64A56] text-white px-4 py-2 rounded hover:bg-[#F64A56]/90"
            >
              Yes
            </button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
