export type DealType = "sale" | "rental" | "handover";

export const MILESTONES_CONFIG: Record<DealType, string[]> = {
  sale: [
    "lead",
    "viewing_scheduled",
    "offer_made",
    "offer_accepted",
    "due_diligence",
    "financing_approved",
    "contract_signed",
    "deposit_received",
    "closing",
    "handover_complete"
  ],
  rental: [
    "lead",
    "viewing_scheduled",
    "application_submitted",
    "application_approved",
    "lease_terms_agreed",
    "lease_signed",
    "deposit_collected",
    "move_in_complete"
  ],
  handover: [
    "inspection_completed",
    "keys_handed_over",
    "utilities_transferred",
    "meter_readings_recorded",
    "inventory_report_signed",
    "confirmed_both_parties"
  ]
};
