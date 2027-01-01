"use client";

import { Button } from "@/components/ui/button";
import { useGetMyAppointments } from "@/hooks/appointment.hook";
import { Appointment } from "@/types/appointment.type";

import Link from "next/link";
import { useSearchParams } from "next/navigation";


const formatJoiningTime = (date: string | Date | null | undefined) => {
  if (!date) return "N/A";

  return new Date(date).toLocaleString("en-BD", {
    timeZone: "Asia/Dhaka",
    day: "2-digit",
    month: "long",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
};

export default function AppointmentList() {
  const params = useSearchParams();
  const status = params.get("status");

  const { data } = useGetMyAppointments({ page: 1, limit: 100 });

const appointments: Appointment[] = data?.data ?? [];

  if (status === "failure") {
    return (
      <div>
        <div>
          <h1>Payment Failed</h1>
          <p>Please check your vendor</p>
          <Link href="/dashboard/my-appointments">Go back to appointments</Link>
        </div>
      </div>
    );
  }

  if (status === "success") {
    return (
      <div>
        <div>
          <h1>Payment Successful</h1>
          <p>Please be prepared to join the video call</p>
          <Link href="/dashboard/my-appointments">Go back to appointments</Link>
        </div>
      </div>
    );
  }

  if (appointments.length === 0) {
    return <p>There is not appointment</p>;
  }

  return (
    <div>
   {appointments.map(({specialist, status, id,joiningTime, serialNumber }) => (
  <div key={id} className="border rounded-md p-3">
    <div className="w-full flex gap-3">
      <span>Doctor: {specialist?.name ?? "N/A"}</span>
      <span>Joining Time: {formatJoiningTime(joiningTime)}</span>
      <span>Serial Number: {serialNumber ?? "N/A"}</span>
      <span>Status: {status}</span>

      <div className="ml-auto">
        <Button>Join</Button>
      </div>
    </div>
  </div>
))}
    </div>
  );
}