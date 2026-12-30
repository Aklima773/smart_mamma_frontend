import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Textarea } from "@/components/ui/textarea";
import { useApproveSpecialist, useGetAllSpecialist } from "@/hooks";
import { ApproveSpecialistPayload, Specialist, SpecialistParams } from "@/types";
import { useState } from "react";

interface Props extends SpecialistParams {
  selectedId: string;
  onClose: () => void;
}

export default function SpecialistReviewSheet({
  selectedId,
  onClose,
  ...params
}: Props) {
  const [confirmRejection, setConfirmRejection] = useState(false);
  const [rejectionReason, setRejectionReason] = useState("");

  const { data } = useGetAllSpecialist(params);
  const { mutate: verify, isPending } = useApproveSpecialist();



  const selectedSpecialist = data?.data?.find((specialist : Specialist) => specialist.id === selectedId);

  const handleClose = () => {

    if (isPending) return;

    setConfirmRejection(false);
    setRejectionReason("");
    onClose();
  };

  const handleReviewAction = (status: "APPROVED" | "REJECTED") => {

     if (!selectedId || isPending) return;

    const reason = rejectionReason.trim();

    if (status === "REJECTED" && !reason) {
      return;
    }

    const reviewData: ApproveSpecialistPayload = {
      specialistId: selectedId,
      verificationStatus: status,
      ...(status === "REJECTED"
        ? { rejectionReason: reason }
        : {})
      
    };


    console.log("Selected specialist ID:", selectedId);
    console.log("Review payload:", reviewData);


    verify(reviewData, {
      onSuccess: (res) => {
        console.log("Success", res);
        handleClose();
      },
      onError: (error) => {
        console.log("Error", error);
      },
    });
  };

  if (!selectedSpecialist) {
    return null;
  }
   console.log("Selected specialist:", selectedSpecialist);
  return (
    <Sheet open={!!selectedId} onOpenChange={handleClose}>
      <SheetContent side="left">
        <SheetHeader>
          <SheetTitle>Review and take action</SheetTitle>
          <SheetDescription>This action cannot be undone.</SheetDescription>
        </SheetHeader>
        Doctor Name: {selectedSpecialist.name}
        <SheetFooter>
          {confirmRejection ? (
            <div className="flex flex-col gap-3">
              <Textarea
                value={rejectionReason}
                onChange={(e) => setRejectionReason(e.target.value)}
              />

              <div className="flex gap-2">
                <Button
                  onClick={handleClose}
                  variant="outline"
                  size="lg"
                  className="flex-1"
                >
                  Cancel
                </Button>
                <Button
                  onClick={() => handleReviewAction("REJECTED")}
                  variant="destructive"
                  size="lg"
                  className="flex-1"
                  disabled={!rejectionReason}
                >
                  Confirm Rejection
                </Button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <Button
                onClick={() => setConfirmRejection(true)}
                variant="destructive"
                size="lg"
                className="flex-1"
              >
                Reject
              </Button>
              <Button
                onClick={() => handleReviewAction("APPROVED")}
                variant="default"
                size="lg"
                className="flex-1"
              >
                Approve
              </Button>
            </div>
          )}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
}