// New hire onboarding for managers. Follows the On-Boarding SOP and the New Hire Checklist (Dec 2026).

export type Item = { label: string; section: Section | null; needed: boolean };
export type Section = "Paperwork" | "Tech & Equipment" | "Training";
export const PAPER_SECTIONS: Section[] = ["Paperwork", "Tech & Equipment", "Training"];

const paper = (section: Section, label: string, needed = true): Item => ({ label, section, needed });
const extra = (label: string, needed = true): Item => ({ label, section: null, needed });

// Everything on the paper checklist, plus the SOP steps the paper doesn't have (section null).
export const ITEMS: Record<string, Item> = {
  resume:           paper("Paperwork", "Resume/Application"),
  offer_letter:     paper("Paperwork", "Signed Offer Letter"),
  drug_physical:    paper("Paperwork", "Drug & Physical Evaluation"),
  safety_handbook:  paper("Paperwork", "Safety Handbook"),
  handbook:         paper("Paperwork", "Employee Handbook"),
  emergency:        paper("Paperwork", "Emergency Contact"),
  benefits_booklet: paper("Paperwork", "Medical Benefits Booklet"),
  family_birthday:  paper("Paperwork", "Family Birthday Form"),
  orientation:      paper("Paperwork", "Orientation"),
  benefits_enroll:  paper("Paperwork", "Benefit Enrollment (30 day)"),
  mvr:              paper("Paperwork", "MVR if needed"),
  copy_id:          paper("Paperwork", "Copy of ID"),
  copy_ssn:         paper("Paperwork", "Copy of SS#"),
  i9:               paper("Paperwork", "I-9"),
  w4:               paper("Paperwork", "W-4"),
  direct_deposit:   paper("Paperwork", "Direct Deposit"),
  add_qbo:          paper("Paperwork", "Add to QBO"),
  schedule_reviews: paper("Paperwork", "Schedule 7 & 30 Day"),

  ppe:              paper("Tech & Equipment", "PPE"),
  tablet:           paper("Tech & Equipment", "Tablet/Computer", false),
  phone:            paper("Tech & Equipment", "Phone"),
  email:            paper("Tech & Equipment", "Email", false),
  goformz:          paper("Tech & Equipment", "GoFormz"),
  monday:           paper("Tech & Equipment", "Monday"),
  keys:             paper("Tech & Equipment", "Keys (wait for approval)", false),
  shared_drive:     paper("Tech & Equipment", "Google Shared Drive", false),
  business_card:    paper("Tech & Equipment", "Business Card", false),
  credit_card:      paper("Tech & Equipment", "Credit Card", false),
  quickbooks:       paper("Tech & Equipment", "QuickBooks"),

  safety_orient:    paper("Training", "Safety Orientation"),
  ppe_training:     paper("Training", "PPE"),
  stormwater:       paper("Training", "Stormwater App Trainings"),
  lifting:          paper("Training", "Proper Lifting"),
  qa:               paper("Training", "Q&A"),
  navigator:        paper("Training", "Employee Navigator access"),

  phone_screen:     extra("Phone screening done"),
  interview:        extra("Interview done"),
  references:       extra("References called"),
  boots_told:       extra("Told them to bring their own boots on day 1"),
  fleet_email:      extra("Emailed the Fleet Manager for equipment and accounts"),
  mbi_sent:         extra("MBI form sent to them and to the clinic"),
  cdl:              extra("Copy of CDL and Medical Examiner’s Certificate", false),
  workforce:        extra("Workforce app invite sent"),
  certificates:     extra("Copies of their certificates"),
  safety_board:     extra("Added to the Monday Employee Safety Board"),
  ppe_check:        extra("They have all their PPE, including boots"),
  pin_ppe:          extra("PPE"),
  pin_tools:        extra("Hand and Power Tools"),
  pin_confined:     extra("Confined Space in Construction"),
  pin_skid:         extra("Intro to Skid Steer Loaders"),
  pin_house:        extra("Housekeeping Safety Orientation"),
  pin_fire:         extra("Fire Extinguisher Safety"),
  driver_test:      extra("Driver Test", false),
  driver_training:  extra("Driver Training", false),
  plan_60:          extra("Plan for 60 days: any other training needed?", false),
  ready:            extra("Management says they’re ready for boots on the ground"),
  review_7:         extra("7 day check-in done"),
  review_30:        extra("30 day check-in done"),
};

export type DocId =
  | "application" | "phone-screening" | "mbi-form" | "mbi-flyer" | "i9" | "w4" | "direct-deposit"
  | "emergency-en" | "emergency-es" | "family-birthday" | "safety" | "benefits-en" | "benefits-es"
  | "handbook" | "workforce-sop" | "sop" | "checklist";

export type Doc = { id: DocId; name: string; pages: number; group: string; lang?: "en" | "es" };
export const DOC_GROUPS = ["Before you hire", "Fill out and sign", "For them to keep", "For you"];
// In the order they come out of the printer.
export const DOCS: Doc[] = [
  { id: "application",     name: "Employment Application",          pages: 3,  group: DOC_GROUPS[0] },
  { id: "phone-screening", name: "Phone Screening Questions",       pages: 2,  group: DOC_GROUPS[0] },
  { id: "mbi-form",        name: "MBI Form (drug test, physical)",  pages: 1,  group: DOC_GROUPS[1] },
  { id: "i9",              name: "I-9",                             pages: 4,  group: DOC_GROUPS[1] },
  { id: "w4",              name: "W-4 (2026)",                      pages: 5,  group: DOC_GROUPS[1] },
  { id: "direct-deposit",  name: "Direct Deposit",                  pages: 1,  group: DOC_GROUPS[1] },
  { id: "emergency-en",    name: "Emergency Contact",               pages: 1,  group: DOC_GROUPS[1], lang: "en" },
  { id: "emergency-es",    name: "Emergency Contact (Spanish)",     pages: 1,  group: DOC_GROUPS[1], lang: "es" },
  { id: "family-birthday", name: "Family Birthdays",                pages: 1,  group: DOC_GROUPS[1] },
  { id: "safety",          name: "Safety Acknowledgments",          pages: 16, group: DOC_GROUPS[1] },
  { id: "benefits-en",     name: "2027 Benefits Guide",             pages: 21, group: DOC_GROUPS[2], lang: "en" },
  { id: "benefits-es",     name: "2027 Benefits Guide (Spanish)",   pages: 21, group: DOC_GROUPS[2], lang: "es" },
  { id: "handbook",        name: "Employee Handbook",               pages: 55, group: DOC_GROUPS[2] },
  { id: "workforce-sop",   name: "Workforce App Instructions",      pages: 2,  group: DOC_GROUPS[2] },
  { id: "mbi-flyer",       name: "MBI Clinics and Free Lyft Flyer", pages: 2,  group: DOC_GROUPS[2] },
  { id: "checklist",       name: "New Hire Checklist (blank)",      pages: 1,  group: DOC_GROUPS[3] },
  { id: "sop",             name: "On-Boarding SOP",                 pages: 2,  group: DOC_GROUPS[3] },
];

export type Step = {
  id: string; part: string; title: string; notes?: string[]; items: string[]; docs?: DocId[];
  links?: { name: string; url: string }[]; due?: "day1" | "day7" | "day30";
};
const drive = "https://drive.google.com/file/d/";
export const PARTS = ["Hiring", "Before day 1", "Day 1", "Check-ins"];
export const STEPS: Step[] = [
  { id: "apply", part: PARTS[0], title: "Review their resume", items: ["resume"], docs: ["application"],
    notes: ["No resume? Have them fill out an application."] },
  { id: "screen", part: PARTS[0], title: "Phone screening", items: ["phone_screen"], docs: ["phone-screening"],
    notes: ["If they pass, move on to the interview.", "If they don’t, talk over the answers with the hiring manager."] },
  { id: "interview", part: PARTS[0], title: "Interview", items: ["interview", "references"],
    notes: ["Set the time with the hiring manager.", "Call references if the interview goes well, depending on the position."] },
  { id: "offer", part: PARTS[0], title: "Send the offer letter", items: ["offer_letter", "boots_told"],
    notes: ["They need their own steel or composite toe boots by their first day."] },
  { id: "request", part: PARTS[0], title: "Ask for equipment and accounts", items: ["fleet_email"],
    notes: ["Offer accepted? Email the Fleet Manager what they need. Mark what’s needed on the Checklist tab first."] },

  { id: "drug", part: PARTS[1], title: "ID, drug test and physical", items: ["copy_id", "mbi_sent", "drug_physical"], docs: ["mbi-form", "mbi-flyer"],
    links: [{ name: "MBI locations", url: drive + "1Fobs26ufaIIIiBsrki_J8L1hQ_d_lhOl/view" }, { name: "MBI clinic emails", url: "https://docs.google.com/document/d/1Nc1KxOg2PSMgpeyhf5JubxKcDeR9rvlC/edit" }],
    notes: ["You need a copy of their physical ID card before they can start.", "Send the filled out MBI form to them with the locations, and to the clinic."] },
  { id: "mvr", part: PARTS[1], title: "Driving record", items: ["mvr", "cdl"],
    notes: ["Only if they’ll drive. Wait for these results and the drug test before the paperwork."] },
  { id: "paperwork", part: PARTS[1], title: "New hire paperwork",
    items: ["i9", "w4", "copy_ssn", "direct_deposit", "emergency", "handbook", "safety_handbook", "family_birthday", "benefits_booklet"],
    docs: ["i9", "w4", "direct-deposit", "emergency-en", "emergency-es", "handbook", "safety", "family-birthday", "benefits-en", "benefits-es"],
    notes: ["For the I-9, they pick which documents to show from the list on the form.", "Safety Acknowledgments cover the PPE policy and workers’ comp clinics.", "Add their shirt size on the Checklist tab."] },
  { id: "accounts", part: PARTS[1], title: "Accounts and logins",
    items: ["add_qbo", "navigator", "workforce", "email", "goformz", "monday", "quickbooks", "shared_drive"], docs: ["workforce-sop"],
    notes: ["Employee Navigator emails them to pick their benefits.", "Give passwords in person. Don’t save them here."] },
  { id: "gear", part: PARTS[1], title: "Equipment", items: ["ppe", "phone", "tablet", "keys", "business_card", "credit_card"],
    notes: ["DTEC gives them a hard hat, vest, safety glasses, gloves and ear protection.", "Keys: wait for approval."] },
  { id: "certs", part: PARTS[1], title: "Certificates", items: ["certificates", "safety_board"],
    notes: ["Attach them on the Monday Employee Safety Board and put a copy in the employee folder."] },

  { id: "orient", part: PARTS[2], title: "Orientation", due: "day1", items: ["ppe_check", "orientation", "safety_orient", "ppe_training", "lifting", "qa"],
    links: [{ name: "Open the orientation slides", url: "/modules/orientation-en/lesson" }, { name: "Slides in Spanish", url: "/modules/orientation-es/lesson" }],
    notes: ["Also go over: who they report to, the Drug and Alcohol Policy, drive time, JSAs and job site emergency contacts."] },
  { id: "trainings", part: PARTS[2], title: "Trainings", items: ["pin_ppe", "pin_tools", "pin_confined", "pin_skid", "pin_house", "pin_fire", "stormwater"],
    notes: ["The first six are through Pinnacol. The last one is this app."], links: [{ name: "Stormwater trainings", url: "/" }] },
  { id: "operator", part: PARTS[2], title: "Operators only", items: ["driver_test", "driver_training", "plan_60"],
    notes: ["Not an operator? These are already marked not needed."] },
  { id: "ready", part: PARTS[2], title: "Final check", items: ["schedule_reviews", "ready"],
    notes: ["Put the 7 and 30 day check-ins on the calendar.", "Double check with Management that they’re ready."] },

  { id: "day7", part: PARTS[3], title: "7 day check-in", due: "day7", items: ["review_7"], notes: ["Ask how it’s going."] },
  { id: "day30", part: PARTS[3], title: "30 day check-in", due: "day30", items: ["review_30", "benefits_enroll"], docs: ["benefits-en", "benefits-es"],
    notes: ["Go over their training.", "They sign up for benefits now in Employee Navigator."] },
];

export type ItemState = { needed?: boolean; done?: boolean; by?: string; at?: string };
export type Info = Partial<Record<InfoKey, string>>;
export type Hire = { id: string; info: Info; items: Record<string, ItemState>; created_at: string; created_by: string | null; updated_at: string; finished_at: string | null };

export const INFO_FIELDS = [
  { key: "name", label: "Name", type: "text" }, { key: "start", label: "Start Date", type: "date" },
  { key: "position", label: "Position", type: "text" }, { key: "manager", label: "Manager", type: "text" },
  { key: "phone", label: "Phone", type: "tel" }, { key: "email", label: "Email", type: "email" },
  { key: "biz_phone", label: "Business Phone", type: "tel" }, { key: "biz_email", label: "Business Email", type: "email" },
  { key: "shirt", label: "Shirt Size", type: "text" },
] as const;
export const LOGINS = ["Email", "GoFormz", "Monday", "QuickBooks", "Employee Navigator"] as const;
export type InfoKey = (typeof INFO_FIELDS)[number]["key"] | "notes" | `login_${(typeof LOGINS)[number]}`;
export const INFO_KEYS: string[] = [...INFO_FIELDS.map((f) => f.key), "notes", ...LOGINS.map((l) => `login_${l}`)];

export const isNeeded = (h: Hire, k: string) => h.items[k]?.needed ?? ITEMS[k].needed;
export const isDone = (h: Hire, k: string) => !!h.items[k]?.done;
export const openItems = (h: Hire, s: Step) => s.items.filter((k) => isNeeded(h, k) && !isDone(h, k));
export const nextStep = (h: Hire) => STEPS.find((s) => openItems(h, s).length > 0);
export function progress(h: Hire) {
  const need = Object.keys(ITEMS).filter((k) => isNeeded(h, k));
  return { done: need.filter((k) => isDone(h, k)).length, total: need.length };
}

function addDays(iso: string, n: number) { const d = new Date(iso + "T12:00:00"); d.setDate(d.getDate() + n); return d; }
export const fmtDay = (d: Date) => d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
/** Check-in days, and coverage: the 1st of the month after the first 60 days. */
export function keyDates(start?: string) {
  if (!start || !/^\d{4}-\d\d-\d\d$/.test(start)) return null;
  const d60 = addDays(start, 60);
  return { day1: addDays(start, 0), day7: addDays(start, 7), day30: addDays(start, 30), coverage: new Date(d60.getFullYear(), d60.getMonth() + 1, 1, 12) };
}
