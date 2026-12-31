import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Dispatch, SetStateAction } from "react";
import { Specialist, SpecialistParams } from "@/types";
import { useApproveSpecialist, useSuspenseGetAllSpecialist } from "@/hooks";
import TablePagination from "@/components/ui/table-pagination";


interface Props extends SpecialistParams {
  handleReview: Dispatch<SetStateAction<string>>;
   page: number;
  handlePageChange: Dispatch<SetStateAction<number>>;

}

export default function SpecialistApprovalTable({
   page,
    handlePageChange,
  handleReview,
 ...params
}: Props) {


  
const { data } = useSuspenseGetAllSpecialist({
  ...params,
  page,
});
  const specialists = data?.data ?? [];
  const totalPages = data?.meta?.totalPages ?? 0;




  return (
    <>
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Name</TableHead>
            <TableHead>License No.</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Contact No.</TableHead>
            <TableHead>Specialization</TableHead>
            <TableHead className="text-right">Action</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {specialists.map((specialist: Specialist) => (
            <TableRow key={specialist.id}>
              <TableCell>{specialist.name}</TableCell>
              <TableCell>{specialist.licenseNumber}</TableCell>
              <TableCell>{specialist.email}</TableCell>
              <TableCell>
                {specialist.contactNumber ? specialist.contactNumber : "-"}
              </TableCell>
              <TableCell>{specialist.specialization}</TableCell>
              <TableCell className="text-right">
                {specialist.user.emailVerified ? (
                  <Button
                  variant="outline"
                  onClick={() => handleReview(specialist.id)}
                  disabled={specialist.verificationStatus !== "PENDING"}
                >
                  Review
                </Button>
                ) : (

                
                  <Button
                  disabled
                  
                >
                  Not Verified
                </Button>
               
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>

<div className="my-5">
       <TablePagination
   page={page}
        totalPages={data?.meta?.totalPages ?? 0}
    handlePageChange={handlePageChange}
  />
</div>

    </>
  );
}