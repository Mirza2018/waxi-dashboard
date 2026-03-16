"use client";

import { Card } from "@/components/ui/card";
import {
  Users,
  User,
  Gift,
  DollarSign,
  Eye,
  CarFront,
  Loader2,
  Loader,
} from "lucide-react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { UserDetailsModal } from "@/components/user-details-modal";
import {
  useCountAllQuery,
  useEarningAllQuery,
  useUsersUnApproveListQuery,
} from "@/redux/api/adminApi";
import { Spinnaker } from "next/font/google";

const userOverviewData = [
  { month: "Jan", users: 600 },
  { month: "Feb", users: 650 },
  { month: "Mar", users: 700 },
  { month: "Apr", users: 720 },
  { month: "May", users: 740 },
  { month: "Jun", users: 770 },
  { month: "Jul", users: 800 },
  { month: "Aug", users: 820 },
  { month: "Sep", users: 840 },
  { month: "Oct", users: 860 },
  { month: "Nov", users: 880 },
  { month: "Dec", users: 900 },
];

const earningOverviewData = [
  { month: "Jan", earnings: 700 },
  { month: "Feb", earnings: 850 },
  { month: "Mar", earnings: 750 },
  { month: "Apr", earnings: 600 },
  { month: "May", earnings: 550 },
  { month: "Jun", earnings: 700 },
  { month: "Jul", earnings: 750 },
  { month: "Aug", earnings: 800 },
  { month: "Sep", earnings: 850 },
  { month: "Oct", earnings: 900 },
  { month: "Nov", earnings: 850 },
  { month: "Dec", earnings: 700 },
];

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
];

export default function OverviewPage() {
  const { data: countAll, isLoading: countLoading } = useCountAllQuery({});
  const currentYear = new Date().getFullYear();

  const [selectedYear, setSelectedYear] = useState(currentYear.toString());

  const { data: earningData, isLoading: earningLoading } = useEarningAllQuery({
    year: selectedYear,
  });

  const years = [currentYear - 1, currentYear, currentYear + 1];
  const [selectedUser, setSelectedUser] = useState<
    (typeof approvals)[0] | null
  >(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [confirmAction, setConfirmAction] = useState<{
    type: "accept" | "decline" | null;
    userId: number | null;
  }>({ type: null, userId: null });

  const StatCard = ({
    icon: Icon,
    label,
    value,
  }: {
    icon: typeof Users;
    label: string;
    value: React.ReactNode;
  }) => (
    <Card className="bg-white p-6 border border-[var(--secondary-bg)] shadow-sm hover:shadow-md transition-shadow">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-[var(--secondary-text)] mb-2">{label}</p>

          <h3 className="text-2xl font-bold text-[var(--secondary-text)]">
            {value}
          </h3>
        </div>

        <Icon className="w-6 h-6 text-[var(--highlight)]" />
      </div>
    </Card>
  );
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);

  function cleanQueryParams(obj: Record<string, any>): Record<string, any> {
    return Object.fromEntries(
      Object.entries(obj).filter(([, value]) => value != null && value !== ""),
    );
  }

  const params = {
    page: currentPage,
    limit: rowsPerPage,
  };

  const { data, isLoading } = useUsersUnApproveListQuery(
    cleanQueryParams(params),
  );

  const allUsers = data?.data?.users || [];
  const count = countAll?.data;

  const formattedData = count?.userOverview.map((item) => {
    const [month, value] = Object.entries(item)[0];

    return {
      month: month.charAt(0).toUpperCase() + month.slice(1),
      users: value,
    };
  });
  const earningFormattedData = Object.entries(
    earningData?.data?.earning || {},
  ).map(([month, value]) => ({
    month: month[0].toUpperCase() + month.slice(1),
    earnings: value,
  }));

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Users}
          label="Total Users"
          value={
            countLoading ? (
              <Loader className="h-5 w-5 animate-spin" />
            ) : (
              (count?.totalUser ?? 0)
            )
          }
        />
        <StatCard
          icon={User}
          label="Pro Users"
          value={
            countLoading ? (
              <Loader className="h-5 w-5 animate-spin" />
            ) : (
              (count?.proUser ?? 0)
            )
          }
        />
        <StatCard
          icon={CarFront}
          label="Total Raffle Created"
          value={
            countLoading ? (
              <Loader className="h-5 w-5 animate-spin" />
            ) : (
              (count?.totalRaffle ?? 0)
            )
          }
        />
        <StatCard
          icon={DollarSign}
          label="Overall Earnings"
          value={
            countLoading ? (
              <Loader className="h-5 w-5 animate-spin " />
            ) : count?.totalEarning ? (
              "$" + count?.totalEarning
            ) : (
              0
            )
          }
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Overview Chart */}
        <Card className="bg-white p-6 border border-[var(--secondary-bg)] shadow-sm">
          <h2 className="text-lg font-semibold text-[var(--secondary-text)] mb-6">
            User Overview
          </h2>
          <ResponsiveContainer width="100%" height={250}>
            <AreaChart data={formattedData}>
              <defs>
                <linearGradient id="colorUsers" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="var(--highlight)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="var(--highlight)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--secondary-bg)"
              />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Area
                type="monotone"
                dataKey="users"
                stroke="var(--highlight)"
                fillOpacity={1}
                fill="url(#colorUsers)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </Card>

        {/* Earning Overview Chart */}
        <Card className="bg-white p-6 border border-[var(--secondary-bg)] shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-[var(--secondary-text)]">
              Earning Overview
            </h2>
            <Select value={selectedYear} onValueChange={setSelectedYear}>
              <SelectTrigger className="w-24 h-9 text-sm bg-primary text-white hover:bg-primary/90">
                <SelectValue />
              </SelectTrigger>

              <SelectContent>
                {years.map((year) => (
                  <SelectItem key={year} value={year.toString()}>
                    {year}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={earningFormattedData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--secondary-bg)"
              />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Bar
                dataKey="earnings"
                fill="var(--highlight)"
                radius={[8, 8, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </Card>
      </div>

      {/* Users Approvals Table */}
      <Card className="bg-white p-6 border border-[var(--secondary-bg)] shadow-sm">
        <h2 className="text-lg font-semibold mb-2 text-[var(--secondary-text)]">
          User Approvals
        </h2>
        <div className="rounded-lg border border-border bg-white shadow-sm">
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
      </Card>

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
