import axios from "axios";
import { useListerAuthStore } from "../store/useListerAuthStore";

const API_URL = import.meta.env.VITE_API_URL || "https://api.sabiflow.com/api";

const listerApi = axios.create({
  baseURL: `${API_URL}/real-estate/public/v1`,
  timeout: 20_000,
});

listerApi.interceptors.request.use((config) => {
  config.headers["x-api-key"] = import.meta.env.VITE_SABIFLOW_PUBLIC_KEY;
  const token = useListerAuthStore.getState().token;
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export interface ListerProfile {
  id: string;
  customerId: string;
  name: string;
  email: string;
  phone: string;
  bio?: string;
  photo?: string;
  kind: string;
  status: string;
  commissionPercent: number;
  invitedAt: string;
  joinedAt: string;
  verification: {
    status: string;
    documents: unknown[];
  };
}

export interface ListerDashboard {
  activeListings: number;
  pendingApproval: number;
  newInquiries: number;
  upcomingVisits: number;
  feesCollectedThisMonth: number;
  feesCollectedLastMonth: number;
  listingsByStatus: {
    draft: number;
    pending_approval: number;
    published: number;
    reserved: number;
    sold: number;
    let: number;
    archived: number;
  };
  funnel: {
    inquiries: number;
    visits: number;
    deals: number;
  };
  bookings: {
    total: number;
    completed: number;
    noShow: number;
  };
}

export interface ListerStats {
  agentId: string;
  listings: number;
  published: number;
  openLeads: number;
  upcomingVisits: number;
  feesCollected: number;
  dealsWonValue: number;
  estimatedCommission: number;
}

export interface ListerAttention {
  properties: number;
  inquiries: number;
  bookings: number;
  deals: number;
  requests: number;
  payouts: number;
  total: number;
}

export type ListerPropertyStatus =
  | "draft"
  | "pending_approval"
  | "published"
  | "reserved"
  | "sold"
  | "let"
  | "archived";

export interface ListerPropertyLocation {
  state: string;
  city: string;
  area: string;
  address: string;
  nearby: string;
  lat?: number | null;
  lng?: number | null;
}

export interface ListerPropertyCharge {
  name: string;
  amount?: number;
  refundable?: boolean;
  keptBy?: string;
}

export interface ListerProperty {
  id: string;
  productId: string;
  sku: string;
  slug: string;
  title: string;
  description: string;
  typeId: string;
  purpose: string;
  price: number;
  currency: string;
  pricePeriod: string;
  totalPrice: number;
  serviceCharge: number;
  charges: ListerPropertyCharge[];
  term: { value: number; unit: string } | null;
  amenities: string[];
  extraAmenities: string[];
  rules: string[];
  extraRules: string[];
  bills: string[];
  extraBills: string[];
  sharing: string;
  peoplePerRoom: number | null;
  places: number;
  placesTaken: number;
  placesHeld: number;
  placesLeft: number;
  location: ListerPropertyLocation;
  bedrooms: number | null;
  bathrooms: number | null;
  photos: string[];
  documents: string[];
  videoUrl?: string | null;
  sizeSqm?: number | null;
  status: ListerPropertyStatus;
  agentId: string;
  featured: boolean;
  sample: boolean;
  visitFeeOverride: number | null;
  customFields: Record<string, unknown>;
  createdVia: string;
  hasPendingChanges: boolean;
  views: number;
  rating: { average: number; count: number };
  history: {
    id: string;
    field: string;
    from?: string | null;
    to?: string | null;
    by: string;
    at: string;
    remark?: string | null;
  }[];
  createdAt: string;
  updatedAt: string;
  inquiryCount?: number;
  visitCount?: number;
}

export interface ListerPropertyPayload {
  title: string;
  description: string;
  typeId: string;
  purpose: string;
  price: number;
  currency?: string;
  pricePeriod: string;
  term?: { value: number; unit: "days" | "months" | "years" } | null;
  location: ListerPropertyLocation;
  bedrooms: number | null;
  bathrooms: number | null;
  amenities: string[];
  photos: string[];
  status: ListerPropertyStatus;
  visitFeeOverride?: number | null;
  charges?: ListerPropertyCharge[];
  rules?: string[];
  bills?: string[];
  sharing?: string;
  peoplePerRoom?: number | null;
  places?: number;
  documents?: string[];
  videoUrl?: string | null;
  sizeSqm?: number | null;
  customFields?: Record<string, unknown>;
}

export interface ListerPropertyCounts {
  all: number;
  draft: number;
  pending_approval: number;
  published: number;
  reserved: number;
  sold: number;
  let: number;
  archived: number;
}

export interface ListerPropertyAvailability {
  propertyId: string;
  useDefault: boolean;
  week: { day: number; enabled: boolean; start: string; end: string }[];
  slotMinutes: number;
  maxVisitorsPerSlot: number;
  blackoutDates: string[];
}

export interface ListerPropertySlot {
  date: string;
  start: string;
  end: string;
  capacity: number;
  booked: number;
  available: boolean;
}

export interface ListerPropertyType {
  id: string;
  name: string;
  slug: string;
  isDefault: boolean;
  propertyCount: number;
}

export type ListerInquiryStatus =
  | "new"
  | "contacted"
  | "qualified"
  | "closed_won"
  | "closed_lost";

export interface ListerInquiryActivity {
  id: string;
  type: "note" | "task" | "status" | "email" | string;
  body: string;
  by: string;
  at: string;
  remark?: string | null;
  dueAt?: string | null;
  done?: boolean;
}

export interface ListerInquiryPropertySummary {
  id: string;
  title: string;
  sku: string;
  photo?: string | null;
  typeId: string;
  purpose: string;
  price: number;
  totalPrice: number;
  pricePeriod: string;
  status: string;
  location: ListerPropertyLocation;
  agentId: string;
  places: number;
  placesLeft: number;
}

export interface ListerInquiryContact {
  id?: string;
  name: string;
  email: string;
  phone: string;
}

export interface ListerInquiry {
  id: string;
  reference: string;
  crmLeadId: string;
  propertyId: string;
  property: ListerInquiryPropertySummary;
  customerId?: string | null;
  customer?: ListerInquiryContact | null;
  contact: ListerInquiryContact;
  agentId: string;
  agent?: ListerInquiryContact | null;
  message: string;
  status: ListerInquiryStatus;
  source: string;
  customFields: Record<string, unknown>;
  activities: ListerInquiryActivity[];
  consentAt?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface ListerInquiryCounts {
  all: number;
  new: number;
  contacted: number;
  qualified: number;
  closed_won: number;
  closed_lost: number;
}

export interface ListerCreateInquiryPayload {
  propertyId: string;
  customerId?: string;
  name: string;
  email: string;
  phone: string;
  consent: boolean;
  message: string;
}

export interface ListerCreateInquiryActivityPayload {
  type: "note" | "task";
  body: string;
  dueAt?: string;
}

export type ListerBookingStatus =
  | "pending_payment"
  | "pending_confirmation"
  | "confirmed"
  | "completed"
  | "cancelled"
  | "no_show"
  | string;

export interface ListerBookingInvoice {
  id: string;
  number: string;
  amount: number;
  status: string;
  label: string;
  paymentLink?: string;
  paidAt?: string;
  method?: string;
}

export interface ListerBookingTimelineEntry {
  id: string;
  label: string;
  remark?: string | null;
  by: string;
  at: string;
}

export interface ListerBooking {
  id: string;
  reference: string;
  propertyId: string;
  property: ListerInquiryPropertySummary;
  address: string;
  customerId?: string | null;
  customer?: ListerInquiryContact | null;
  contact: ListerInquiryContact;
  agentId: string;
  agent?: ListerInquiryContact | null;
  hostName?: string | null;
  inquiryId?: string | null;
  date: string;
  start: string;
  end: string;
  startsAt: string;
  endsAt: string;
  timezone: string;
  visitors: number;
  status: ListerBookingStatus;
  mode: string;
  meetingLink?: string | null;
  alsoSee?: unknown[];
  serviceCharge: number;
  fee: number;
  paymentStatus: string;
  invoice?: ListerBookingInvoice | null;
  holdExpiresAt?: string | null;
  customFields: Record<string, unknown>;
  source: string;
  notes?: string | null;
  cancelReason?: string | null;
  manageLink?: string | null;
  timeline: ListerBookingTimelineEntry[];
  createdAt: string;
}

export interface ListerCreateBookingPayload {
  propertyId: string;
  customerId?: string;
  name: string;
  email: string;
  phone: string;
  consent: boolean;
  date: string;
  start: string;
  visitors: number;
  notes?: string;
  mode?: "in_person" | "virtual";
}

export interface ListerRecordBookingPaymentPayload {
  method: string;
  reference?: string;
}

export interface ListerRescheduleBookingPayload {
  date: string;
  start: string;
  reason?: string;
}

export interface ListerBookingOutcomePayload {
  status: "completed" | "no_show";
  remark?: string;
}

export type ListerDealStatus = "open" | "won" | "lost" | string;

export interface ListerDealLine {
  label: string;
  amount: number;
  refundable: boolean;
  keptBy: string;
}

export interface ListerDeal {
  id: string;
  orderNumber: string;
  propertyId: string;
  property: ListerInquiryPropertySummary;
  customerId: string;
  customer?: ListerInquiryContact | null;
  agentId: string;
  agent?: ListerInquiryContact | null;
  inquiryId?: string | null;
  amount: number;
  depositPercent: number;
  status: ListerDealStatus;
  lines: ListerDealLine[];
  held: unknown[];
  source: string;
  offlinePayment: boolean;
  invoices: ListerBookingInvoice[];
  notes?: string | null;
  timeline: ListerBookingTimelineEntry[];
  createdAt: string;
}

export interface ListerDealCounts {
  all: number;
  open: number;
  won: number;
  lost: number;
}

export interface ListerCreateDealPayload {
  propertyId: string;
  customerId: string;
  inquiryId?: string;
  amount: number;
  depositPercent: number;
  notes?: string;
}

interface ListerLoginResponse {
  token: string;
}

export interface ListerPayoutSummaryBucket {
  count: number;
  amount: number;
}

export interface ListerPayoutSummary {
  pending: ListerPayoutSummaryBucket;
  paid: ListerPayoutSummaryBucket;
  void: ListerPayoutSummaryBucket;
}

export interface ListerPayout {
  id: string;
  reference?: string | null;
  status: "pending" | "paid" | "void" | string;
  amount: number;
  currency?: string;
  description?: string | null;
  propertyId?: string | null;
  property?: Partial<ListerInquiryPropertySummary> | null;
  propertyTitle?: string | null;
  propertySku?: string | null;
  dealId?: string | null;
  bookingId?: string | null;
  inquiryId?: string | null;
  method?: string | null;
  bankName?: string | null;
  accountNumber?: string | null;
  paidAt?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface ListerPayoutFilterOption {
  label: string;
  value: string;
}

export interface ListerPayoutFilter {
  key?: string;
  field?: string;
  name?: string;
  label?: string;
  options?: unknown[];
  values?: unknown[];
}

export interface ListerRatingSummary {
  average: number;
  count: number;
}

export interface ListerVerificationDocument {
  name: string;
  url: string;
  size: number;
}

interface ListerMessageResponse {
  message: string;
}

interface ListerProfileUpdateResponse extends ListerMessageResponse {
  data: ListerProfile;
}

export const listerAPI = {
  login: async (email: string, password: string) => {
    const response = await listerApi.post<ListerLoginResponse>("/agent/auth/login", {
      email,
      password,
    });
    return response.data;
  },

  forgotPassword: async (email: string) => {
    const response = await listerApi.post<ListerMessageResponse>(
      "/agent/auth/forgot-password",
      { email }
    );
    return response.data;
  },

  getMe: async () => {
    const response = await listerApi.get<ListerProfile>("/agent/me");
    return response.data;
  },

  updateMe: async (bio: string, photo?: string, phone?: string) => {
    const response = await listerApi.patch<ListerProfileUpdateResponse>("/agent/me", {
      bio,
      ...(photo ? { photo } : {}),
      ...(phone ? { phone } : {}),
    });
    return response.data;
  },

  getDashboard: async () => {
    const response = await listerApi.get<ListerDashboard>("/agent/dashboard");
    return response.data;
  },

  getStats: async () => {
    const response = await listerApi.get<ListerStats>("/agent/stats");
    return response.data;
  },

  getAttention: async () => {
    const response = await listerApi.get<ListerAttention>("/agent/attention");
    return response.data;
  },

  getSettings: async () => {
    const response = await listerApi.get<Record<string, unknown>>("/agent/settings");
    return response.data;
  },

  getPropertyTypes: async () => {
    const response = await listerApi.get<ListerPropertyType[]>("/agent/property-types");
    return response.data;
  },

  getCustomFields: async (entity: string) => {
    const response = await listerApi.get<unknown[]>("/agent/custom-fields", {
      params: { entity },
    });
    return response.data;
  },

  getProperties: async (params: { page: number; limit: number; status?: string }) => {
    const response = await listerApi.get<{ data: ListerProperty[]; total: number }>("/agent/properties", {
      params,
    });
    return response.data;
  },

  getPropertyFilters: async () => {
    const response = await listerApi.get<{ filters: unknown[] }>("/agent/properties/filters");
    return response.data;
  },

  getPropertyCounts: async () => {
    const response = await listerApi.get<ListerPropertyCounts>("/agent/properties/counts");
    return response.data;
  },

  getProperty: async (id: string) => {
    const response = await listerApi.get<ListerProperty>(`/agent/properties/${encodeURIComponent(id)}`);
    return response.data;
  },

  createProperty: async (payload: ListerPropertyPayload) => {
    const response = await listerApi.post<{ message: string; data: ListerProperty }>("/agent/properties", payload);
    return response.data;
  },

  updateProperty: async (id: string, payload: ListerPropertyPayload) => {
    const response = await listerApi.patch<{ message: string; data: ListerProperty }>(
      `/agent/properties/${encodeURIComponent(id)}`,
      payload
    );
    return response.data;
  },

  withdrawProperty: async (id: string, reason: string) => {
    const response = await listerApi.post<{ message: string; data: ListerProperty }>(
      `/agent/properties/${encodeURIComponent(id)}/withdraw`,
      { reason }
    );
    return response.data;
  },

  getPropertyAvailability: async (id: string) => {
    const response = await listerApi.get<ListerPropertyAvailability>(
      `/agent/properties/${encodeURIComponent(id)}/availability`
    );
    return response.data;
  },

  updatePropertyAvailability: async (id: string, payload: Omit<ListerPropertyAvailability, "propertyId">) => {
    const response = await listerApi.put<{ message: string; data: ListerPropertyAvailability }>(
      `/agent/properties/${encodeURIComponent(id)}/availability`,
      payload
    );
    return response.data;
  },

  getPropertySlots: async (id: string, date: string) => {
    const response = await listerApi.get<ListerPropertySlot[]>(
      `/agent/properties/${encodeURIComponent(id)}/slots`,
      { params: { date } }
    );
    return response.data;
  },

  getInquiries: async (params: { page: number; limit: number; status?: string; propertyId?: string }) => {
    const response = await listerApi.get<{ data: ListerInquiry[]; total: number }>("/agent/inquiries", {
      params,
    });
    return response.data;
  },

  getInquiryFilters: async () => {
    const response = await listerApi.get<{ filters: unknown[] }>("/agent/inquiries/filters");
    return response.data;
  },

  getInquiryCounts: async () => {
    const response = await listerApi.get<ListerInquiryCounts>("/agent/inquiries/counts");
    return response.data;
  },

  getInquiry: async (id: string) => {
    const response = await listerApi.get<ListerInquiry>(`/agent/inquiries/${encodeURIComponent(id)}`);
    return response.data;
  },

  createInquiry: async (payload: ListerCreateInquiryPayload) => {
    const response = await listerApi.post<{ message: string; data: ListerInquiry }>("/agent/inquiries", payload);
    return response.data;
  },

  updateInquiryStatus: async (id: string, payload: { status: ListerInquiryStatus; remark?: string }) => {
    const response = await listerApi.post<{ message: string; data: ListerInquiry }>(
      `/agent/inquiries/${encodeURIComponent(id)}/status`,
      payload
    );
    return response.data;
  },

  addInquiryActivity: async (id: string, payload: ListerCreateInquiryActivityPayload) => {
    const response = await listerApi.post<{ message: string; data: ListerInquiry }>(
      `/agent/inquiries/${encodeURIComponent(id)}/activities`,
      payload
    );
    return response.data;
  },

  toggleInquiryActivity: async (id: string, activityId: string) => {
    const response = await listerApi.post<{ message: string; data: ListerInquiry }>(
      `/agent/inquiries/${encodeURIComponent(id)}/activities/${encodeURIComponent(activityId)}/toggle`
    );
    return response.data;
  },

  getBookings: async (params: { status?: string; page: number; limit: number; propertyId?: string }) => {
    const response = await listerApi.get<{ data: ListerBooking[]; total: number }>("/agent/bookings", {
      params,
    });
    return response.data;
  },

  getBookingFilters: async () => {
    const response = await listerApi.get<{ filters: unknown[] }>("/agent/bookings/filters");
    return response.data;
  },

  getBooking: async (id: string) => {
    const response = await listerApi.get<ListerBooking>(`/agent/bookings/${encodeURIComponent(id)}`);
    return response.data;
  },

  createBooking: async (payload: ListerCreateBookingPayload) => {
    const response = await listerApi.post<{ message: string; data: ListerBooking }>("/agent/bookings", payload);
    return response.data;
  },

  recordBookingPayment: async (id: string, payload: ListerRecordBookingPaymentPayload) => {
    const response = await listerApi.post<{ message: string; data: ListerBooking }>(
      `/agent/bookings/${encodeURIComponent(id)}/payment`,
      payload
    );
    return response.data;
  },

  confirmBooking: async (id: string) => {
    const response = await listerApi.post<{ message: string; data: ListerBooking }>(
      `/agent/bookings/${encodeURIComponent(id)}/confirm`
    );
    return response.data;
  },

  rescheduleBooking: async (id: string, payload: ListerRescheduleBookingPayload) => {
    const response = await listerApi.post<{ message: string; data: ListerBooking }>(
      `/agent/bookings/${encodeURIComponent(id)}/reschedule`,
      payload
    );
    return response.data;
  },

  updateBookingDetails: async (id: string, payload: { meetingLink?: string }) => {
    const response = await listerApi.post<{ message: string; data: ListerBooking }>(
      `/agent/bookings/${encodeURIComponent(id)}/details`,
      payload
    );
    return response.data;
  },

  cancelBooking: async (id: string, reason: string) => {
    const response = await listerApi.post<{ message: string; data: ListerBooking }>(
      `/agent/bookings/${encodeURIComponent(id)}/cancel`,
      { reason }
    );
    return response.data;
  },

  recordBookingOutcome: async (id: string, payload: ListerBookingOutcomePayload) => {
    const response = await listerApi.post<{ message: string; data: ListerBooking }>(
      `/agent/bookings/${encodeURIComponent(id)}/outcome`,
      payload
    );
    return response.data;
  },

  getDeals: async (params: {
    page: number;
    limit: number;
    status?: string;
    [key: string]: string | number | undefined;
  }) => {
    const response = await listerApi.get<{
      data: ListerDeal[];
      total: number;
      counts: ListerDealCounts;
    }>("/agent/deals", { params });
    return response.data;
  },

  getDealFilters: async () => {
    const response = await listerApi.get<{ filters: ListerPayoutFilter[] }>("/agent/deals/filters");
    return response.data;
  },

  getDeal: async (id: string) => {
    const response = await listerApi.get<ListerDeal>(`/agent/deals/${encodeURIComponent(id)}`);
    return response.data;
  },

  startDeal: async (payload: ListerCreateDealPayload) => {
    const response = await listerApi.post<{ message: string; data: ListerDeal }>("/agent/deals", payload);
    return response.data;
  },

  getPayouts: async (params: {
    page: number;
    limit: number;
    status?: string;
    [key: string]: string | number | undefined;
  }) => {
    const response = await listerApi.get<{
      data: ListerPayout[];
      total: number;
      summary: ListerPayoutSummary;
    }>("/agent/payouts", { params });
    return response.data;
  },

  getPayoutFilters: async () => {
    const response = await listerApi.get<{ filters: ListerPayoutFilter[] }>("/agent/payouts/filters");
    return response.data;
  },

  getRatingSummary: async () => {
    const response = await listerApi.get<ListerRatingSummary>("/agent/ratings/summary");
    return response.data;
  },

  submitVerification: async (documents: ListerVerificationDocument[]) => {
    const response = await listerApi.post<ListerMessageResponse>("/agent/me/verification", { documents });
    return response.data;
  },
};

export const listerErrorMessage = (error: unknown, fallback: string) => {
  if (!axios.isAxiosError(error)) return fallback;
  if (!error.response) return "We couldn't reach the server. Check your connection and try again.";

  const data = error.response.data as { message?: unknown; error?: unknown } | undefined;
  const message = typeof data?.message === "string" ? data.message : data?.error;
  if (typeof message === "string" && error.response.status < 500) return message;
  return fallback;
};
