import SpecialistApprovalTabs from "@/components/modules/specialist-approval/specialist-approval-tabs";


export default function page() {
  return (
    <section className="p-5">
      <div>
        <h1> Specialist approval </h1>
        <p>Please review and make sure the given data is real.</p>
      </div>
      <SpecialistApprovalTabs />
    </section>
  );
}
