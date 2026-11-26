export type UserRole = "student" | "parent" | "landlord";

export type VerificationStatus =
  | "unverified"
  | "student_verified"
  | "business_verified"
  | "dual_verified";

export interface StudentVerifier {
  id: string;
  maskedName: string;
  college: string;
  course: string;
  batchYear: string;
  roomOrHostel: string;
  proofType: "college_id" | "rent_receipt" | "allotment_slip";
  verifiedAt: string;
  upvotes: number;
}

export interface BusinessDocument {
  name: string;
  docType: "fire_noc" | "mcd_sanction" | "trade_license" | "electricity_bill";
  issuedBy: string;
  verifiedDate: string;
  documentRef: string;
}

export interface VerificationData {
  status: VerificationStatus;
  studentVerificationCount: number;
  studentVerifiers: StudentVerifier[];
  businessVerified: boolean;
  businessVerifiedAt?: string;
  businessDocuments?: BusinessDocument[];
}

export interface CivicAudit {
  fireSafety: {
    status: "compliant" | "expired" | "violation" | "pending";
    fscNumber: string;
    issueDate: string;
    expiryDate: string;
    staircaseCount: number;
    minStaircaseRequired: number;
    hoseReelPressurized: boolean;
    sprinklersInstalled: boolean;
    notes: string;
  };
  structural: {
    sanctionedFloors: number;
    observedFloors: number;
    unauthorizedFloorsCount: number;
    hasBasement: boolean;
    basementUsage: "parking_only" | "illegal_library" | "illegal_dormitory" | "not_present";
    basementRiskLevel: "safe" | "moderate" | "critical";
    sealingWritStatus: "none" | "pending_notice" | "active_writ" | "sealed";
    courtCaseRef?: string;
  };
  zoning: {
    masterPlanCategory: string; // MPD 2021 / MPD 2041
    streetType: "commercial" | "mixed_use_notified" | "residential_unregularized";
    roadWidthMeters: number;
    minRequiredWidthMeters: number;
    isRegularized: boolean;
  };
}

export interface FrictionPoint {
  category:
    | "mess_food"
    | "washroom"
    | "wifi_internet"
    | "curfew"
    | "admin_warden"
    | "laundry"
    | "ac_cooling"
    | "room_space";
  severity: "low" | "medium" | "high" | "critical";
  title: string;
  description: string;
  redditQuote: string;
  sourceSubreddit: string;
  sourceThreadUrl?: string;
}

export interface OSINTIntelligence {
  overallScore: number; // 0-100
  letterGrade: "A" | "B+" | "B" | "C" | "D" | "F";
  summary: string;
  sentimentTags: string[];
  frictionPoints: FrictionPoint[];
  foodQualityScore: number; // 0-10
  washroomHygieneScore: number; // 0-10
  wifiScore: number; // 0-10
  curfewStrictnessScore: number; // 0-10
}

export interface VisualEvidence {
  beforeAfter: {
    title: string;
    brokerBrochureUrl: string;
    studentRealityUrl: string;
    caption: string;
    exifVerified: boolean;
    distanceMetersFromProperty: number;
  };
  gallery: Array<{
    id: string;
    title: string;
    url: string;
    category: "washroom" | "room" | "mess" | "fire_exit" | "meter_board";
    verifiedByResident: string;
    timestamp: string;
    isGeofenced: boolean;
  }>;
}

export interface AnswerItem {
  id: string;
  author: string;
  verifiedResidentBadge: string;
  text: string;
  audioVoiceNoteSeconds?: number;
  upvotes: number;
  bountyEarnedInr: number;
}

export interface ResidentQAItem {
  id: string;
  question: string;
  category: string;
  askedBy: string;
  date: string;
  answers: AnswerItem[];
}

export interface FinancialPricing {
  monthlyRent: number;
  securityDeposit: number;
  depositRefundability: string;
  electricityPerUnitInr: number;
  messFeePerMonth: number;
  hiddenCharges: string[];
}

export interface PropertyDossier {
  id: string;
  name: string;
  type: "college_hostel" | "private_pg" | "independent_flat";
  college: "MSIT" | "IGDTUW";
  address: string;
  distanceToCampusMeters: number;
  coordinates: { lat: number; lng: number };
  dossierRefCode: string;
  lastScannedAt: string;
  verification: VerificationData;
  civic: CivicAudit;
  osint: OSINTIntelligence;
  evidence: VisualEvidence;
  qa: ResidentQAItem[];
  pricing: FinancialPricing;
}
