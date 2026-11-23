import { grievanceOfficer } from "@/data/site";

/** Grievance Officer details (IT Rules 2021 style). Used on the Terms and Privacy pages. */
export function GrievanceOfficerBlock() {
  const g = grievanceOfficer;
  return (
    <div
      className="rounded-[1.5rem] border border-slate-200 bg-slate-50 p-5 text-sm leading-7 text-slate-600"
      data-testid="grievance-officer"
    >
      <p className="font-semibold text-slate-950">
        {g.name}, {g.role}
      </p>
      <p>{g.company}</p>
      <p>Address: {g.address}</p>
      <p>
        Email:{" "}
        <a className="font-medium text-blue-600 no-underline transition-colors hover:text-blue-700" href={`mailto:${g.email}`}>
          {g.email}
        </a>
      </p>
      <p>
        Phone:{" "}
        <a className="font-medium text-blue-600 no-underline transition-colors hover:text-blue-700" href={`tel:${g.phone.replace(/[^+\d]/g, "")}`}>
          {g.phone}
        </a>
      </p>
      <p className="mt-2">{g.acknowledge}</p>
    </div>
  );
}
