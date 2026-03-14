"use client";

import { useState } from "react";
import { ChevronDown, Eye, Search } from "lucide-react";
import { Header } from "@/components/header";
import { UserDetailsModal } from "@/components/user-details-modal";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useUsersUnApproveListQuery } from "@/redux/api/adminApi";
import { Input } from "@/components/ui/input";
import {
  DropdownMenu, 
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";

const approvals = [
  {
    id: 2345,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Peru",
    state: "Lima",
    province: "PE",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2346,
    name: "Thomas De Smet",
    email: "220thomas.desmet@mail.be",
    country: "USA",
    state: "New York",
    province: "NY",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2347,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Canada",
    state: "Toronto",
    province: "ON",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2348,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Mexico",
    state: "Mexico City",
    province: "MX",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2349,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Brazil",
    state: "São Paulo",
    province: "SP",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2350,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Argentina",
    state: "Buenos Aires",
    province: "BA",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2351,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Colombia",
    state: "Bogotá",
    province: "DC",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2352,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Chile",
    state: "Santiago",
    province: "RM",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2353,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Ecuador",
    state: "Quito",
    province: "PZ",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2354,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Venezuela",
    state: "Caracas",
    province: "DF",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2355,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Costa Rica",
    state: "San José",
    province: "SJ",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
  {
    id: 2356,
    name: "Nina Collin",
    email: "ninacollin@example.com",
    country: "Panama",
    state: "Panama City",
    province: "PA",
    documents: [
      {
        name: "NID Document 1",
        file: "cac_certificate.pdf",
        size: "2.4 MB",
        date: "2024-01-10",
      },
      {
        name: "NID Document 2",
        file: "owner_id.pdf",
        size: "1.1 MB",
        date: "2024-01-10",
      },
      {
        name: "Selfie",
        file: "bank_statement.pdf",
        size: "3.8 MB",
        date: "2024-01-11",
      },
    ],
  },
]; 
 
export default function UsersApprovalsPage() {
  const [selectedUser, setSelectedUser] = useState<
    (typeof approvals)[0] | null
  >(null); 
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    type: "accept" | "decline" | null;
    userId: number | null;
  }>({ type: null, userId: null });

  const [rowsPerPage, setRowsPerPage] = useState(8);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  function cleanQueryParams(obj: Record<string, any>): Record<string, any> {
    return Object.fromEntries(
      Object.entries(obj).filter(([, value]) => value != null && value !== ""),
    );
  }

  const params = {
    page: currentPage,
    limit: rowsPerPage,
    ...(searchQuery && { searchTerm: searchQuery }),
    // ...(selectedStatus !== "all" && { status: selectedStatus }),
    // ...(isMultiple !== "all" && { isMultiBooking: isMultiple }),
  };

  const { data, isLoading } = useUsersUnApproveListQuery(cleanQueryParams(params));

  const allUsers = data?.data?.users || [];
  const pagination = data?.data?.meta;
  const totalPages = pagination?.totalPage || 1;






  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">User Approvals</h1>
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-md">
            <Search
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                setCurrentPage(1);
              }}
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
                  <TableHead className="text-foreground">Country</TableHead>
                  <TableHead className="text-right text-foreground">
                    Action
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {allUsers.map((approval) => (
                  <TableRow key={approval._id} className="hover:bg-[#FAFAFA]">
                    <TableCell className="text-sm text-foreground">
                      {approval?._id}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {approval?.fullName}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {approval?.email}
                    </TableCell>
                    <TableCell className="text-sm text-foreground">
                      {approval?.address?.country || "N/A"}
                    </TableCell>
                    <TableCell className="text-right">
                      <button
                        onClick={() => {
                          setSelectedUser(approval);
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
        </div>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between border-t border-border px-6 py-4">
        <div className="flex items-center gap-2">
          <span className="text-sm text-muted-foreground">Rows per page</span>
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

      {/* User Details Modal */}
      {selectedUser && (
        <UserDetailsModal
          isOpen={isModalOpen}
          onClose={() => {
            setIsModalOpen(false);
            setSelectedUser(null);
          }}
          user={{ ...selectedUser, isApproval: true }}
        />
      )}
    </div>
  );
}
