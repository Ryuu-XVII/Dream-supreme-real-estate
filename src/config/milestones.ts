export type PipelineType = "Sale" | "Rental" | "Handover";

export const MILESTONES: Record<PipelineType, string[]> = {
  Sale: [
    "Lead",
    "Viewing Scheduled",
    "Offer Made",
    "Offer Accepted",
    "Due Diligence",
    "Financing Approved",
    "Contract Signed",
    "Deposit Received",
    "Closing",
    "Handover Complete",
  ],
  Rental: [
    "Lead",
    "Viewing Scheduled",
    "Application Submitted",
    "Application Approved",
    "Lease Agreed",
    "Lease Signed",
    "Deposit Collected",
    "Move-In Complete",
  ],
  Handover: [
    "Inspection Done",
    "Keys Handed Over",
    "Utilities Transferred",
    "Meters Recorded",
    "Inventory Signed",
    "Final Signoff",
  ],
};

export const PIPELINE_TYPES: PipelineType[] = ["Sale", "Rental", "Handover"];

export const DOCUMENT_CHECKLIST: Record<PipelineType, string[]> = {
  Sale: ["FICA Documents", "Offer to Purchase", "Bond Approval Letter", "Property Photos", "Transfer Docs"],
  Rental: ["ID Copy", "Proof of Income", "Credit Check", "Lease Agreement", "Entry Inspection Photos"],
  Handover: ["Snag List", "Meter Readings", "Inventory List", "Key Register", "Final Signoff Form"],
};
