"use client";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  useSubscriptionListQuery,
  useSubscriptionUpdateMutation,
} from "@/redux/api/adminApi";

import { CheckCircle2, ChevronDown, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
const initialPlans = [
  {
    id: 1,
    name: "Premium Plan",
    price1: 4.99,
    price12: 54.99,
    features: [
      "Access to all Free features",
      "6 additional lessons",
      "Video-based learning modules",
      "Advanced quizzes",
      "Ad-free experience",
    ],
  },
  {
    id: 2,
    name: "Deluxe Plan",
    price1: 6.99,
    price12: 64.99,
    features: [
      "AI-generated quizzes",
      "Open-ended questions",
      "AI-powered feedback (identifying mistakes and suggesting improvements)",
      "Personalized progress evaluation",
    ],
  },
];

export default function Subscription() {
  const { data, isLoading } = useSubscriptionListQuery({});
  const [updatePlan] = useSubscriptionUpdateMutation();
  const plan = data?.data;

  const [modalOpen, setModalOpen] = useState(false);
  const [editPlan, setEditPlan] = useState(null);

  // Form
  const [formName, setFormName] = useState("");
  const [formPrice, setFormPrice] = useState("");
  const [formdays, setFormDays] = useState("");
  const [formFeatures, setFormFeatures] = useState<string[]>([""]);

  const openEdit = (plan) => {
    setEditPlan(plan);
    setFormName(plan?.title);
    setFormPrice(plan?.amount);
    setFormDays(String(plan?.validateDay));
    setFormFeatures([...plan?.feature]);
    setModalOpen(true);
  };

  const handleSave = async () => {
    const toastId = toast.loading("Please wait...");
    try {
      const res = await updatePlan({
        title: formName,
        amount: Number(formPrice),
        validateDay: String(formdays),
        feature: formFeatures,
      }).unwrap();
      console.log(res);
      toast.success(res?.message || "Plan updated successfully", {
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
    }
    setModalOpen(false);
  };

  return (
    <div>
      <div className="space-y-6 p-2">
        <h1 className="text-xl font-bold">Subscription</h1>

        <div className="flex flex-wrap  gap-6">
          {/* {plans.map((plan) => ( */}
          <div
            key={plan?._id}
            className="bg-card border border-border rounded-xl p-6 relative w-96"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold text-foreground text-center flex-1">
                {plan?.title}
              </h2>
            </div>
            <div className="border-t border-border my-4" />
            <div className="flex items-baseline gap-2 mb-6">
              <span className="text-4xl font-bold text-foreground">
                ${plan?.amount}
              </span>
              <span className="text-muted-foreground font-medium">
                /{plan?.validateDay} days
              </span>
            </div>
            <div className="space-y-3 mb-6">
              {plan?.feature.map((f, i) => (
                <div key={i} className="flex items-start gap-2">
                  <CheckCircle2
                    size={20}
                    className="text-primary mt-0.5 shrink-0"
                  />
                  <span className="text-sm text-foreground">{f}</span>
                </div>
              ))}
            </div>
            <Button className="w-full" onClick={() => openEdit(plan)}>
              Edit
            </Button>
          </div>
          {/* ))} */}
        </div>

        <Dialog open={modalOpen} onOpenChange={setModalOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>
                {/* {editPlan ? "Edit Subscription" : "Add Subscription"} */}
                Edit Subscription
              </DialogTitle>
            </DialogHeader>
            <div className="space-y-5 mt-2">
              <div>
                <p className="font-semibold text-sm mb-1">Plan Name</p>
                <Input
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="Enter Name"
                  className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0"
                />
              </div>
              <div>
                <p className="font-semibold text-sm mb-1">Plan Price</p>
                <Input
                  value={formPrice}
                  onChange={(e) => setFormPrice(e.target.value)}
                  placeholder="Enter 1 Month Price"
                  className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0"
                />
              </div>
              <div>
                <p className="font-semibold text-sm mb-1">Plan Days</p>
                {/* <Input
                  value={formdays}
                  onChange={(e) => setFormDays(e.target.value)}
                  placeholder="Enter 1 Month Price"
                  className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0"
                /> */}
                {/* const [formdays, setFormDays] = useState(""); */}
                <Select
                  value={formdays}
                  onValueChange={(value) => setFormDays(value)}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Days" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="10">10 Days</SelectItem>
                    <SelectItem value="15">15 Days</SelectItem>
                    <SelectItem value="30">30 Days</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Collapsible defaultOpen>
                <CollapsibleTrigger className="flex items-center gap-2 font-semibold text-sm">
                  <ChevronDown size={16} /> Feature
                </CollapsibleTrigger>

                <CollapsibleContent className="mt-2 space-y-3">
                  {formFeatures.map((f, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <Input
                        value={f}
                        onChange={(e) => {
                          const newFeatures = [...formFeatures];
                          newFeatures[i] = e.target.value;
                          setFormFeatures(newFeatures);
                        }}
                        placeholder="Enter Feature"
                        className="border-0 border-b border-border rounded-none px-0 focus-visible:ring-0"
                      />

                      {/* Remove Button */}
                      <button
                        onClick={() => {
                          const newFeatures = formFeatures.filter(
                            (_, index) => index !== i,
                          );
                          setFormFeatures(newFeatures);
                        }}
                        className="text-red-500 hover:text-red-600"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  ))}

                  {/* Add Feature */}
                  <button
                    onClick={() => setFormFeatures((prev) => [...prev, ""])}
                    className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mt-2"
                  >
                    <Plus size={16} /> Add More Feature
                  </button>
                </CollapsibleContent>
              </Collapsible>
              <Button className="w-full" onClick={handleSave}>
                Save Change
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
