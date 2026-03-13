"use client";

import { useState } from "react";
import { X, Download, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogClose,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { getImageUrl } from "@/redux/getBaseUrl";
import { toast } from "sonner";
import {
  useUserAcceptMutation,
  useUserBlockUnBlockMutation,
  useUserRejectMutation,
} from "@/redux/api/adminApi";

interface UserDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  user: {
    id: number;
    name: string;
    email: string;
    country: string;
    state: string;
    province: string;
    isBanned?: boolean;
    isApproval?: boolean;
    documents?: Array<{
      name: string;
      file: string;
      size: string;
      date: string;
    }>;
  };
}

export function UserDetailsModal({
  isOpen,
  onClose,
  user,
}: UserDetailsModalProps) {
  const [showBanConfirm, setShowBanConfirm] = useState(false);
  const [showUnbanConfirm, setShowUnbanConfirm] = useState(false);
  const [showAcceptConfirm, setShowAcceptConfirm] = useState(false);
  const [showDeclineConfirm, setShowDeclineConfirm] = useState(false);
  const [isBanned, setIsBanned] = useState(user?.isBlocked || false);
  const [userAccept] = useUserAcceptMutation();
  const [userReject] = useUserRejectMutation();
  const [userBlockUnBlock] = useUserBlockUnBlockMutation();

  const handleBan = async () => {
    const toastId = toast.loading("Please wait...");
    try {
      const res = await userBlockUnBlock(user?._id).unwrap();
      console.log();
      toast.success(res?.message || "User Ban successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.data?.err?.message ||
          "An error occurred during user ban",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setIsBanned(true);
      setShowBanConfirm(false);
    }
  };

  const handleUnban =async () => {
    const toastId = toast.loading("Please wait...");
    try {
      const res = await userBlockUnBlock(user?._id).unwrap();
      console.log();
      toast.success(res?.message || "User Unban successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.data?.err?.message ||
          "An error occurred during user unban",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setIsBanned(false);
      setShowUnbanConfirm(false);
    }
  };

  const handleAccept = async () => {
    const toastId = toast.loading("Please wait...");
    try {
      const res = await userAccept(user?._id).unwrap();
      console.log();
      toast.success(res?.message || "User approved successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.data?.err?.message ||
          "An error occurred during user approval",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setShowAcceptConfirm(false);
      onClose();
    }
  };

  const handleDecline = async () => {
    const toastId = toast.loading("Please wait...");
    try {
      const res = await userReject(user?._id).unwrap();
      console.log();
      toast.success(res?.message || "User Rejected successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.data?.err?.message ||
          "An error occurred during user rejection",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setShowDeclineConfirm(false);
      onClose();
    }
  };

  const isApprovalModal = user.isApproval === true;

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-3">
              <img
                src={getImageUrl(user?.profileImage)}
                alt={user?.name}
                className="h-12 w-12 rounded-full object-cover"
              />
              <span className="text-2xl font-bold text-[#204A87]">
                {user?.fullName}
              </span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-foreground">
                BASIC INFORMATION
              </h3>
              <div className="space-y-3 border-b border-border pb-4">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Email
                  </span>
                  <span className="text-sm text-foreground">{user?.email}</span>
                </div>
              </div>
            </div>
            {/* Address */}
            <div>
              <h3 className="mb-4 text-lg font-bold text-foreground">
                ADDRESS
              </h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    Country
                  </span>
                  <span className="text-sm text-foreground">
                    {user?.address?.country || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    State
                  </span>
                  <span className="text-sm text-foreground">
                    {user?.address?.state || "N/A"}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm font-medium text-foreground">
                    City
                  </span>
                  <span className="text-sm text-foreground">
                    {user?.address?.city || "N/A"}
                  </span>
                </div>
              </div>
            </div>
            {/* Documents */}

            {/* test */}

            {user?.userDocuments && (
              <div className=" space-y-3">
                <h3 className="mb-4 text-lg font-bold text-foreground">
                  DOCUMENTS
                </h3>

                {/* ND License */}
                {Object.entries(user?.userDocuments).map(
                  ([name, value], index) => (
                    <div key={index} className="">
                      <div className="rounded-lg border border-border p-4">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5F5F5]">
                              <span className="text-sm font-bold text-[#204A87]">
                                📄
                              </span>
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground capitalize">
                                {name}
                              </p>
                              <p className="text-xs text-muted-foreground">
                                {value.split("/").pop()}
                              </p>
                              {/* <p className="text-xs text-muted-foreground">
                                Uploaded 2024-01-10 {value.split("/").pop()}
                              </p> */}
                            </div>
                          </div>
                          <a
                            href={getImageUrl(value)}
                            download
                            target="_blank"
                            rel="noopener noreferrer"
                            className="cursor-pointer rounded-lg p-2 text-[#204A87] hover:bg-[#204A87]/10 inline-flex items-center justify-center"
                          >
                            <Download className="h-5 w-5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ),
                )}
              </div>
            )}

            {isApprovalModal ? (
              <div className="flex gap-3">
                <Button
                  onClick={() => setShowAcceptConfirm(true)}
                  className="flex-1 bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
                >
                  Accept
                </Button>
                <Button
                  onClick={() => setShowDeclineConfirm(true)}
                  className="flex-1 bg-[#F64A56] text-white hover:bg-[#F64A56]/90"
                >
                  Decline
                </Button>
              </div>
            ) : (
              <div className="flex gap-3">
                {isBanned ? (
                  <Button
                    onClick={() => setShowUnbanConfirm(true)}
                    className="flex-1 bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
                  >
                    Unban User
                  </Button>
                ) : (
                  <Button
                    onClick={() => setShowBanConfirm(true)}
                    className="flex-1 bg-[#F64A56] text-white hover:bg-[#F64A56]/90"
                  >
                    Ban User
                  </Button>
                )}
              </div>
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Ban Confirmation Dialog */}
      <Dialog open={showBanConfirm} onOpenChange={setShowBanConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure you want to ban this user?</DialogTitle>
          </DialogHeader>

          <div className="flex gap-3">
            <button
              onClick={() => setShowBanConfirm(false)}
              className="px-4 py-2 border rounded"
            >
              No
            </button>

            <button
              onClick={handleBan}
              className="bg-[#F64A56] text-white px-4 py-2 rounded hover:bg-[#F64A56]/90"
            >
              Yes
            </button>
          </div>
        </DialogContent>
      </Dialog>
      {/* Unban Confirmation Dialog */}
      <Dialog open={showUnbanConfirm} onOpenChange={setShowUnbanConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure you want to unban this user?</DialogTitle>
          </DialogHeader>

          <div className="flex gap-3">
            <button
              onClick={() => setShowUnbanConfirm(false)}
              className="px-4 py-2 border rounded"
            >
              No
            </button>

            <button
              onClick={() => {
                handleUnban();
                setShowUnbanConfirm(false);
              }}
              className="bg-[#22C55E] text-white px-4 py-2 rounded hover:bg-[#22C55E]/90"
            >
              Yes
            </button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Accept Confirmation Dialog */}
      <Dialog open={showAcceptConfirm} onOpenChange={setShowAcceptConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure to Accept this user?</DialogTitle>
          </DialogHeader>

          <div className="flex gap-3">
            <button
              onClick={() => setShowAcceptConfirm(false)}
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
      <Dialog open={showDeclineConfirm} onOpenChange={setShowDeclineConfirm}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you sure to Decline this user?</DialogTitle>
          </DialogHeader>

          <div className="flex gap-3">
            <button
              onClick={() => setShowDeclineConfirm(false)}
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
    </>
  );
}
