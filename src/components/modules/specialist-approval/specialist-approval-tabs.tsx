"use client";

import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import { Suspense, useState } from "react";


import { Input } from "@/components/ui/input";
import { SpecialistParams, SpecialistVerificationStatus } from "@/types";
import SpecialistReviewSheet from "./specialist-review-sheet";
import SpecialistApprovalTable from "./specialist-approval-table";
import SpecialistApprovalTableLoading from "./specialist-approval-table-loading";
import useDebounce from "@/hooks/debounce.hook";
import TablePagination from "@/components/ui/table-pagination";


const verificationStatus: ["ALL" | SpecialistVerificationStatus, string][] = [
  ["APPROVED", "Approved"],
  ["PENDING", "Pending"],
  ["REJECTED", "Rejected"],
  ["ALL", "All"],
];

export default function SpecialistApprovalTabs() {
  const [tab, setTab] = useState<"ALL" | SpecialistVerificationStatus>("ALL");
  const [selectedId, setSelectedId] = useState("");

  const [searchInput, setSearchInput] = useState("");

  const debounchSearch = useDebounce(searchInput);
const [page, setPage] = useState(1);
const [totalPages, setTotalPages] = useState(1);
  // console.log({searchInput, debounchSearch})

  const queryParams: SpecialistParams = {
    page,
    limit: 10,
    ...(tab === "ALL" ? {} : { verificationStatus: tab }),
    searchTerm : debounchSearch
  };

  return (
    <>
      <div className="flex justify-between my-5">
        <div>
          <Input
          onChange={(e) => setSearchInput(e.target.value)}
           type="search"
          placeholder="Search by name or email" />
        </div>
        <Tabs value={tab} onValueChange={(value) => setTab(value)}>
          <TabsList>
            {verificationStatus.map(([value, label]) => (
              <TabsTrigger key={value} value={value}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>
      </div>

      <Suspense fallback={<SpecialistApprovalTableLoading />}>
        <SpecialistApprovalTable {...queryParams}
         handleReview={setSelectedId}
          setTotalPages={setTotalPages}
          />
      </Suspense>

      <TablePagination
  page={page}
  // totalPages={totalPages}
  handlePageChange={setPage}
/>

      <SpecialistReviewSheet
        selectedId={selectedId}
        onClose={() => setSelectedId("")}
        {...queryParams}
      />
    </>
  );
}