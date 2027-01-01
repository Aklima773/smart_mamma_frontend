
import { getAllPublicSpecialists, getPublicSpecialistProfile } from "@/api";
import SpecialistBooking from "@/components/modules/specialist/specialist-booking";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  ArrowLeft,
  BriefcaseBusiness,
  GraduationCap,
  ScrollText,
  Stethoscope,
  Wallet,
} from "lucide-react";
import Link from "next/link";

export async function generateStaticParams() {
  const limit = 100;
  const first = await getAllPublicSpecialists({ page: 1, limit });

  const totalPages = first.meta.totalPages ?? 1;

  const all = [...first.data];

  for (let page = 2; page <= totalPages; page++) {
    const data = await getAllPublicSpecialists({ page, limit });
    all.push(...data.data);
  }

  return all.map((specialist) => ({ id: specialist.id }));
}

export default async function page({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const data = await getPublicSpecialistProfile(id);

  const specialist = data.data || undefined;

  if (!specialist) {
    return (
      <div className="py-10 text-center">
        <p className="text-muted-foreground">Specialist not found.</p>
        <Button
          variant="link"
          render={<Link href="/specialists">Back to specialist</Link>}
          nativeButton={false}
        >
          Back to specialist
        </Button>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-8">
      <div className="my-10">
        <Button
          variant="ghost"
          size="sm"
          className="mb-4"
          render={<Link href="/specialists" />}
          nativeButton={false}
        >
          <ArrowLeft /> Back to specialist
        </Button>
        <Card>
          <CardHeader>
            <CardTitle className="text-2xl">{specialist.name}</CardTitle>
            <CardDescription className="flex items-center gap-1.5">
              <Stethoscope className="size-4" />
              {specialist.specialization}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 text-muted-foreground">
            <p className="flex items-center gap-2">
              <GraduationCap className="size-4 shrink-0" />
              {specialist.qualifications}
            </p>
            <p className="flex items-center gap-2">
              <BriefcaseBusiness className="size-4 shrink-0" />
              {specialist.experienceYears}{" "}
              {specialist.experienceYears === 1 ? "year" : "years"} of experience
            </p>
            <p className="flex items-center gap-2">
              <ScrollText className="size-4 shrink-0" />
              License No: {specialist.licenseNumber}
            </p>
            {specialist.consultationFee != null && (
              <p className="flex items-center gap-2">
                <Wallet className="size-4 shrink-0" />
                Consultation fee: ৳{specialist.consultationFee}
              </p>
            )}
            {specialist.bio && (
              <div className="pt-2">
                <p className="font-medium text-foreground">About</p>
                <p>{specialist.bio}</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
      <div className="space-y-4">
        <div>
          <h2 className="text-lg font-semibold">Book appointment</h2>
          <p className="text-sm text-muted-foreground">
            Today&apos;s available slots. Booking redirects to bKash payment.
          </p>
        </div>
        <SpecialistBooking specialistId={specialist.id} />
        
      </div>
    </div>
  );
}