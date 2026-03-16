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
  useComplainSendMailMutation,
  useComplainStatusUpdateMutation,
  useUserAcceptMutation,
  useUserBlockUnBlockMutation,
  useUserRejectMutation,
} from "@/redux/api/adminApi";
import { Textarea } from "./ui/textarea";
import { cn } from "@/lib/utils";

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

export function ComplaintDetailsModal({
  isOpen,
  onClose,
  user,
}: UserDetailsModalProps) {
  const [complainSendMail] = useComplainSendMailMutation();
  const [complainStatus] = useComplainStatusUpdateMutation();
  const [mail, setMail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSendmail = async () => {
    const toastId = toast.loading("Please wait...");
    setLoading(true);
    console.log(mail);
    const data = {
      email: user?.email,
      message: "mail",
    };

    try {
      const res = await complainSendMail(data).unwrap();
      console.log();
      toast.success(res?.message || "Mail send successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.data?.err?.message ||
          "An error occurred during send mail",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      setMail("");
      onClose();
      setLoading(false);
    }
  };
  const handleUpdateStatus = async (status) => {
    const toastId = toast.loading("Please wait...");
    const data = {
      status: {
        status,
      },
      id: user?._id,
    };

    try {
      const res = await complainStatus(data).unwrap();
      console.log();
      toast.success(res?.message || "Status updated successfully", {
        id: toastId,
        duration: 2000,
      });
    } catch (error) {
      toast.error(
        error?.data?.message ||
          error?.data?.err?.message ||
          "An error occurred during update status",
        {
          id: toastId,
          duration: 2000,
        },
      );
    } finally {
      onClose();
    }
  };

  return (
    <>
      <Dialog open={isOpen} onOpenChange={onClose}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-sm font-bold text-black">
              Case Details
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Basic Information */}
            <div>
              <h3 className="mb-4  font-semibold text-black">
                Description of the Complaint or Claim
              </h3>
              <div className="space-y-3 border border-border p-3 px-5 rounded-xl bg-muted min-h-24 capitalize">
                <p>{user?.description || "N/A"}</p>
              </div>
            </div>

            <div>
              <h3 className="mb-4  font-semibold text-black">Your Response</h3>
              <Textarea
                onChange={(e) => setMail(e.target.value)}
                className={cn("border border-gray-300")}
              />
            </div>

            {/* test */}

            <Button
              onClick={handleSendmail}
              disabled={loading}
              className="flex-1 bg-primary text-white hover:bg-primary/90"
            >
              {loading ? "Sending..." : "Send Mail"}
            </Button>

            <div className=" w-fit ">
              {user?.status === "progress" && (
                <>
                  <h3 className="  font-semibold text-black pb-3">Mark As</h3>
                  <Button
                    onClick={() => handleUpdateStatus("solved")}
                    className="flex-1 bg-[#22C55E] text-white hover:bg-[#22C55E]/90"
                  >
                    Solved
                  </Button>
                </>
              )}
              {user?.status === "open" && (
                <>
                  <h3 className="  font-semibold text-black pb-3">Mark As</h3>
                  <Button
                    onClick={() => handleUpdateStatus("progress")}
                    className="flex-1 bg-[#2563EB] text-white hover:bg-[#2563EB]/90"
                  >
                    In Progress
                  </Button>
                </>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
