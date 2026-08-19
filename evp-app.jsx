import { useState, useEffect, useMemo } from "react";
import {
  ShieldCheck, Building2, User, Calendar, Upload, CheckCircle2, XCircle, Clock,
  AlertTriangle, CreditCard, Download, Settings, LayoutDashboard, ChevronRight,
  ChevronLeft, Search, Eye, Camera, MapPin, Phone, IndianRupee, Lock, ArrowLeft,
  Plus, Save, Mail, TrendingUp, FileCheck2, FileX2, MessageSquare, FileText,
  Briefcase, AlertCircle, Users, Percent, Type, Palette, Landmark, History, X
} from "lucide-react";

/* ---------------------------------------------------------------------- */
/*  DESIGN TOKENS + GLOBAL STYLE                                          */
/* ---------------------------------------------------------------------- */

const GlobalStyle = () => (
  <style>{`
    @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans:wght@400;500;600;700&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

    :root{
      --ink:#0F1626; --ink-2:#1B2540; --ink-3:#293355;
      --paper:#F3F4F8; --card:#FFFFFF; --line:#E3E5EE; --line-2:#EDEEF4;
      --text:#161B2E; --slate:#5B6478; --slate-2:#8A92A6;
      --brand:#2647D6; --brand-2:#1B35A8; --brand-bg:#EAEEFD;
      --seal:#0E9F6E; --seal-bg:#E4F7EE;
      --amber:#C2760A; --amber-bg:#FCF0DC;
      --crimson:#C0362C; --crimson-bg:#FBE7E5;
      --gold:#9C7A2E;
    }
    .evp-app{ font-family:'IBM Plex Sans',ui-sans-serif,system-ui; background:var(--paper); color:var(--text); min-height:100vh; }
    .evp-mono{ font-family:'IBM Plex Mono',ui-monospace,monospace; }
    .evp-card{ background:var(--card); border:1px solid var(--line); border-radius:14px; }
    .evp-input{ width:100%; background:#fff; border:1px solid var(--line); border-radius:9px; padding:9px 12px; font-size:13.5px; color:var(--text); outline:none; transition:border-color .15s; }
    .evp-input:focus{ border-color:var(--brand); box-shadow:0 0 0 3px var(--brand-bg); }
    .evp-label{ font-size:12px; font-weight:600; color:var(--slate); letter-spacing:.02em; margin-bottom:5px; display:block; }
    .evp-btn{ display:inline-flex; align-items:center; gap:7px; font-weight:600; font-size:13.5px; padding:10px 16px; border-radius:9px; cursor:pointer; transition:all .15s; border:1px solid transparent; white-space:nowrap; }
    .evp-btn:disabled{ opacity:.45; cursor:not-allowed; }
    .evp-btn-primary{ background:var(--brand); color:#fff; }
    .evp-btn-primary:hover:not(:disabled){ background:var(--brand-2); }
    .evp-btn-ghost{ background:#fff; border-color:var(--line); color:var(--text); }
    .evp-btn-ghost:hover:not(:disabled){ border-color:var(--slate-2); }
    .evp-btn-danger{ background:#fff; border-color:var(--crimson-bg); color:var(--crimson); }
    .evp-btn-danger:hover:not(:disabled){ background:var(--crimson-bg); }
    .evp-btn-seal{ background:var(--seal); color:#fff; }
    .evp-btn-seal:hover:not(:disabled){ background:#0b8259; }
    .evp-btn-sm{ padding:6px 11px; font-size:12.5px; border-radius:7px; }

    .badge{ display:inline-flex; align-items:center; gap:5px; font-size:11.5px; font-weight:600; padding:4px 10px; border-radius:100px; white-space:nowrap; letter-spacing:.01em; }
    .badge-newreq{ background:var(--brand-bg); color:var(--brand-2); }
    .badge-awaiting{ background:var(--amber-bg); color:var(--amber); }
    .badge-paid{ background:#E7ECFF; color:var(--brand-2); }
    .badge-completed{ background:var(--seal-bg); color:var(--seal); }
    .badge-rejected{ background:var(--crimson-bg); color:var(--crimson); }
    .badge-clarify{ background:#FFF1DD; color:#9A5B00; }
    .pr-standard{ background:#EEF0F5; color:var(--slate); }
    .pr-medium{ background:var(--amber-bg); color:var(--amber); }
    .pr-high{ background:var(--crimson-bg); color:var(--crimson); }

    .evp-tab{ font-size:13px; font-weight:600; color:var(--slate); padding:9px 4px; border-bottom:2.5px solid transparent; cursor:pointer; white-space:nowrap; }
    .evp-tab.active{ color:var(--ink); border-color:var(--brand); }
    .evp-tab:hover{ color:var(--ink); }

    .evp-radio-card{ border:1.5px solid var(--line); border-radius:12px; padding:13px 14px; cursor:pointer; transition:all .12s; background:#fff; }
    .evp-radio-card:hover{ border-color:#C7CDE0; }
    .evp-radio-card.sel{ border-color:var(--brand); background:var(--brand-bg); }

    .seal-ring{ display:flex; align-items:center; justify-content:center; border-radius:50%; border:2px dashed currentColor; }

    @keyframes sealStamp{ 0%{ transform:scale(2) rotate(-14deg); opacity:0;} 60%{ transform:scale(0.94) rotate(-2deg); opacity:1;} 100%{ transform:scale(1) rotate(0deg);} }
    .seal-stamp{ animation:sealStamp .5s cubic-bezier(.2,.9,.3,1.2); }

    @keyframes fadeUp{ from{opacity:0; transform:translateY(6px);} to{opacity:1; transform:translateY(0);} }
    .fade-up{ animation:fadeUp .3s ease both; }

    .verify-frame{ position:relative; width:96px; height:96px; }
    .verify-frame .corner{ position:absolute; width:16px; height:16px; border-color:var(--ink); }
    .verify-frame .tl{ top:0; left:0; border-top:2.5px solid; border-left:2.5px solid; }
    .verify-frame .tr{ top:0; right:0; border-top:2.5px solid; border-right:2.5px solid; }
    .verify-frame .bl{ bottom:0; left:0; border-bottom:2.5px solid; border-left:2.5px solid; }
    .verify-frame .br{ bottom:0; right:0; border-bottom:2.5px solid; border-right:2.5px solid; }

    table.evp-table{ width:100%; border-collapse:collapse; }
    table.evp-table th{ text-align:left; font-size:11px; font-weight:700; color:var(--slate-2); text-transform:uppercase; letter-spacing:.04em; padding:9px 14px; border-bottom:1px solid var(--line); white-space:nowrap; }
    table.evp-table td{ padding:12px 14px; border-bottom:1px solid var(--line-2); font-size:13px; vertical-align:middle; }
    table.evp-table tr:hover td{ background:#FAFAFD; }

    ::-webkit-scrollbar{ height:8px; width:8px; }
    ::-webkit-scrollbar-thumb{ background:#D3D7E4; border-radius:8px; }

    @media print{
      .no-print{ display:none !important; }
      .print-only-block{ display:block !important; }
      body{ background:#fff; }
    }
  `}</style>
);

/* ---------------------------------------------------------------------- */
/*  MOCK DATA                                                              */
/* ---------------------------------------------------------------------- */

const DEMO_AGENCY = "Veritas BGV Solutions";
const COMPANY = { name: "NovaEdge Technologies", initials: "NE", tagline: "Employment Verification Portal" };

const VERIFICATION_TYPES = [
  { key: "employee_details", label: "Employee Details Verification", desc: "Confirms core employment facts on record — dates, designation, employment status.", icon: FileText },
  { key: "physical", label: "Physical Employment Verification", desc: "In-person / on-site confirmation with a visit report and photo evidence.", icon: MapPin },
  { key: "detailed", label: "Detailed Verification", desc: "Comprehensive check including conduct, eligibility for rehire, and reporting structure.", icon: Briefcase },
];

const PRIORITIES = [
  { key: "standard", label: "Standard" },
  { key: "medium", label: "Medium Priority" },
  { key: "high", label: "High Priority" },
];

const DEFAULT_SETTINGS = {
  gstPercent: 18,
  pricing: {
    employee_details: { standard: 300, medium: 500, high: 750 },
    physical: { standard: 750, medium: 1000, high: 1500 },
    detailed: { standard: 500, medium: 750, high: 1000 },
  },
  turnaround: {
    standard: "3–5 business days",
    medium: "1–2 business days",
    high: "Same / next business day",
  },
  disclosableFields: {
    "Dates of employment": true,
    "Designation / role": true,
    "Employment type (FTE/Contract)": true,
    "Reason for leaving": true,
    "Eligibility for rehire": true,
    "Compensation / salary": false,
    "Performance ratings": false,
  },
  company: { name: "NovaEdge Technologies", initials: "NE" },
  portalLink: "https://verify.novaedge.com/bgv",
  emailTemplate:
`Dear {{requester_name}},

Thank you for contacting NovaEdge Technologies regarding employment verification for {{candidate_name}}.

Please submit your request through our official Employment Verification Portal:
{{portal_link}}

Applicable verification processing fees are payable by the requesting organization / BGV agency, and are shown on the portal before payment along with the expected turnaround time.

We're unable to process verification requests received by email or phone in order to protect candidate data.

Regards,
HR Shared Services
NovaEdge Technologies`,
};

const VERIFICATION_QUESTION_OPTIONS = [
  "Confirm dates of employment",
  "Confirm designation / role held",
  "Confirm employment type (FTE / Contract)",
  "Confirm reason for leaving",
  "Confirm eligibility for rehire",
];

// Internal "source of truth" HR records, used to cross-check submitted claims
const EMPLOYMENT_RECORDS = {
  "NE-10231": { name: "Arjun Mehta", doj: "2021-06-14", dol: null, designation: "Senior Software Engineer", type: "Full-time", status: "Active" },
  "NE-09884": { name: "Divya Raman", doj: "2019-01-08", dol: "2026-05-30", designation: "Product Manager", type: "Full-time", status: "Relieved" },
  "NE-11002": { name: "Karthik Subramaniam", doj: "2022-03-21", dol: "2025-12-19", designation: "QA Lead", type: "Full-time", status: "Relieved" },
  "NE-08765": { name: "Sneha Iyer", doj: "2020-09-01", dol: "2026-04-10", designation: "UX Designer", type: "Full-time", status: "Relieved" },
  "NE-99120": { name: "Rohit Nair", doj: null, dol: null, designation: null, type: null, status: "No record found" },
  "NE-10577": { name: "Priya Nair", doj: "2021-11-03", dol: "2026-06-25", designation: "HRBP", type: "Full-time", status: "Relieved" },
};

function seedRequests() {
  const base = [
    {
      id: "REQ-2026-0142", agency: DEMO_AGENCY, requesterName: "Ramesh Kulkarni", requesterEmail: "ramesh.kulkarni@veritasbgv.in",
      client: "Finlytics Corp", candidateName: "Arjun Mehta", employeeId: "NE-10231",
      claimedDoj: "2021-06-14", claimedDol: "", claimedDesignation: "Senior Software Engineer",
      questions: VERIFICATION_QUESTION_OPTIONS.slice(0, 3), consentGiven: true, consentFile: "arjun_mehta_consent.pdf",
      type: "employee_details", priority: "standard", status: "paid", submittedAt: "2026-08-14T10:12:00", paidAt: "2026-08-14T10:20:00",
      fee: 300, gst: 54, total: 354,
    },
    {
      id: "REQ-2026-0143", agency: DEMO_AGENCY, requesterName: "Ramesh Kulkarni", requesterEmail: "ramesh.kulkarni@veritasbgv.in",
      client: "Orbit Cloud Systems", candidateName: "Divya Raman", employeeId: "NE-09884",
      claimedDoj: "2019-01-08", claimedDol: "2026-05-30", claimedDesignation: "Product Manager",
      questions: VERIFICATION_QUESTION_OPTIONS, consentGiven: true, consentFile: "divya_raman_consent.pdf",
      type: "physical", priority: "high", status: "paid", submittedAt: "2026-08-15T09:02:00", paidAt: "2026-08-15T09:10:00",
      fee: 1500, gst: 270, total: 1770,
      physical: { address: "", contact: "", visitDate: "", visitStatus: "", notes: "", evidence: "" },
    },
    {
      id: "REQ-2026-0144", agency: "ClearCheck Screening", requesterName: "Anita Bose", requesterEmail: "anita.bose@clearcheck.co.in",
      client: "Finlytics Corp", candidateName: "Karthik Subramaniam", employeeId: "NE-11002",
      claimedDoj: "2022-03-21", claimedDol: "2025-12-19", claimedDesignation: "QA Lead",
      questions: VERIFICATION_QUESTION_OPTIONS.slice(0, 4), consentGiven: true, consentFile: "karthik_s_consent.pdf",
      type: "detailed", priority: "medium", status: "awaiting_payment", submittedAt: "2026-08-17T14:40:00", paidAt: null,
      fee: 750, gst: 135, total: 885,
    },
    {
      id: "REQ-2026-0139", agency: DEMO_AGENCY, requesterName: "Ramesh Kulkarni", requesterEmail: "ramesh.kulkarni@veritasbgv.in",
      client: "PixelForge Studios", candidateName: "Sneha Iyer", employeeId: "NE-08765",
      claimedDoj: "2020-09-01", claimedDol: "2026-04-10", claimedDesignation: "UX Designer",
      questions: VERIFICATION_QUESTION_OPTIONS.slice(0, 2), consentGiven: true, consentFile: "sneha_iyer_consent.pdf",
      type: "employee_details", priority: "standard", status: "completed", submittedAt: "2026-08-05T11:00:00", paidAt: "2026-08-05T11:08:00",
      fee: 300, gst: 54, total: 354, result: "Verified — details match", verifiedAt: "2026-08-08T16:20:00", verificationId: "EVR-559102",
    },
    {
      id: "REQ-2026-0140", agency: "ClearCheck Screening", requesterName: "Anita Bose", requesterEmail: "anita.bose@clearcheck.co.in",
      client: "Orbit Cloud Systems", candidateName: "Rohit Nair", employeeId: "NE-99120",
      claimedDoj: "2021-02-01", claimedDol: "2024-11-15", claimedDesignation: "Systems Analyst",
      questions: VERIFICATION_QUESTION_OPTIONS, consentGiven: true, consentFile: "rohit_nair_consent.pdf",
      type: "physical", priority: "medium", status: "rejected", submittedAt: "2026-08-02T08:30:00", paidAt: "2026-08-02T08:45:00",
      fee: 1000, gst: 180, total: 1180, rejectReason: "No matching employment record found for Employee ID NE-99120.",
      physical: { address: "44 Anna Salai, Chennai", contact: "Security Desk", visitDate: "2026-08-04", visitStatus: "Unable to verify", notes: "No record on internal HRIS for this employee ID.", evidence: "" },
    },
    {
      id: "REQ-2026-0141", agency: DEMO_AGENCY, requesterName: "Ramesh Kulkarni", requesterEmail: "ramesh.kulkarni@veritasbgv.in",
      client: "Finlytics Corp", candidateName: "Priya Nair", employeeId: "NE-10577",
      claimedDoj: "2021-11-03", claimedDol: "2026-06-20", claimedDesignation: "HR Business Partner",
      questions: VERIFICATION_QUESTION_OPTIONS, consentGiven: true, consentFile: "priya_nair_consent.pdf",
      type: "detailed", priority: "high", status: "clarification", submittedAt: "2026-08-16T12:15:00", paidAt: "2026-08-16T12:22:00",
      fee: 1000, gst: 180, total: 1180, clarificationNote: "Leaving date submitted (20 Jun 2026) does not match internal records (25 Jun 2026). Please confirm with candidate / attach revised consent if details were amended.",
    },
  ];
  return base;
}

/* ---------------------------------------------------------------------- */
/*  HELPERS                                                                */
/* ---------------------------------------------------------------------- */

const formatINR = (n) => `₹${Number(n).toLocaleString("en-IN")}`;
const fmtDate = (iso) => !iso ? "—" : new Date(iso).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
const fmtDateTime = (iso) => !iso ? "—" : new Date(iso).toLocaleString("en-IN", { day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" });
let idSeed = 145;
const nextReqId = () => `REQ-2026-${String(idSeed++).padStart(4, "0")}`;

function calcFee(settings, type, priority) {
  const fee = settings.pricing?.[type]?.[priority] ?? 0;
  const gst = Math.round(fee * (settings.gstPercent / 100));
  return { fee, gst, total: fee + gst };
}

const STATUS_META = {
  awaiting_payment: { label: "Awaiting Payment", cls: "badge-awaiting", icon: Clock },
  paid: { label: "Paid · Awaiting HR Verification", cls: "badge-paid", icon: FileCheck2 },
  clarification: { label: "Clarification Requested", cls: "badge-clarify", icon: MessageSquare },
  completed: { label: "Completed · Approved", cls: "badge-completed", icon: CheckCircle2 },
  rejected: { label: "Rejected", cls: "badge-rejected", icon: XCircle },
};
const PRIORITY_META = {
  standard: { label: "Standard", cls: "pr-standard" },
  medium: { label: "Medium Priority", cls: "pr-medium" },
  high: { label: "High Priority", cls: "pr-high" },
};
const TYPE_LABEL = Object.fromEntries(VERIFICATION_TYPES.map(t => [t.key, t.label]));

/* ---------------------------------------------------------------------- */
/*  SMALL SHARED COMPONENTS                                                */
/* ---------------------------------------------------------------------- */

function StatusBadge({ status }) {
  const m = STATUS_META[status] || STATUS_META.awaiting_payment;
  const Icon = m.icon;
  return <span className={`badge ${m.cls}`}><Icon size={12} strokeWidth={2.5} />{m.label}</span>;
}
function PriorityBadge({ priority }) {
  const m = PRIORITY_META[priority] || PRIORITY_META.standard;
  return <span className={`badge ${m.cls}`}>{m.label}</span>;
}

function Seal({ size = 56, tone = "seal", children }) {
  const color = tone === "seal" ? "var(--seal)" : tone === "brand" ? "var(--brand)" : tone === "crimson" ? "var(--crimson)" : "var(--slate)";
  return (
    <div className="seal-ring seal-stamp" style={{ width: size, height: size, color }}>
      {children}
    </div>
  );
}

function VerifyFrame({ vid }) {
  return (
    <div className="verify-frame">
      <div className="corner tl" /><div className="corner tr" /><div className="corner bl" /><div className="corner br" />
      <div className="w-full h-full flex flex-col items-center justify-center gap-1">
        <ShieldCheck size={26} color="var(--ink)" strokeWidth={1.6} />
        <span className="evp-mono" style={{ fontSize: 8, color: "var(--slate)" }}>{vid || "—"}</span>
      </div>
    </div>
  );
}

function Field({ label, required, children, hint }) {
  return (
    <div>
      <label className="evp-label">{label}{required && <span style={{ color: "var(--crimson)" }}> *</span>}</label>
      {children}
      {hint && <p style={{ fontSize: 11.5, color: "var(--slate-2)", marginTop: 4 }}>{hint}</p>}
    </div>
  );
}

function SectionCard({ icon: Icon, title, right, children }) {
  return (
    <div className="evp-card p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {Icon && <Icon size={16} color="var(--brand)" strokeWidth={2.2} />}
          <h3 style={{ fontSize: 13.5, fontWeight: 700 }}>{title}</h3>
        </div>
        {right}
      </div>
      {children}
    </div>
  );
}

function EmptyState({ icon: Icon, title, desc }) {
  return (
    <div className="flex flex-col items-center justify-center text-center py-16 px-6">
      <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3" style={{ background: "var(--line-2)" }}>
        <Icon size={20} color="var(--slate-2)" />
      </div>
      <p style={{ fontWeight: 700, fontSize: 14 }}>{title}</p>
      <p style={{ fontSize: 12.5, color: "var(--slate)", maxWidth: 320, marginTop: 4 }}>{desc}</p>
    </div>
  );
}

function Toast({ toast }) {
  if (!toast) return null;
  return (
    <div className="fixed bottom-5 right-5 z-50 fade-up no-print">
      <div className="evp-card px-4 py-3 flex items-center gap-2 shadow-lg" style={{ boxShadow: "0 10px 30px rgba(15,22,38,.15)" }}>
        <CheckCircle2 size={16} color="var(--seal)" />
        <span style={{ fontSize: 13, fontWeight: 600 }}>{toast}</span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  HEADER + ROLE SWITCH                                                   */
/* ---------------------------------------------------------------------- */

function Header({ role, setRole, screen, setScreen }) {
  const roles = [
    { key: "agency", label: "Agency Portal", icon: Building2 },
    { key: "hr", label: "HR Console", icon: LayoutDashboard },
    { key: "admin", label: "Admin Settings", icon: Settings },
  ];
  return (
    <div className="no-print" style={{ background: "var(--ink)" }}>
      <div className="max-w-7xl mx-auto px-5 py-3 flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setScreen(role === "agency" ? "agency-list" : role === "hr" ? "hr-dashboard" : "admin")}>
          <div className="w-9 h-9 rounded-full flex items-center justify-center" style={{ border: "1.5px dashed rgba(255,255,255,.55)" }}>
            <ShieldCheck size={17} color="#fff" strokeWidth={2} />
          </div>
          <div>
            <div style={{ color: "#fff", fontWeight: 700, fontSize: 14, lineHeight: 1.1 }}>{COMPANY.name}</div>
            <div style={{ color: "rgba(255,255,255,.55)", fontSize: 11, letterSpacing: ".02em" }}>Employment Verification Portal</div>
          </div>
        </div>
        <div className="flex items-center gap-1 p-1 rounded-full" style={{ background: "rgba(255,255,255,.08)" }}>
          {roles.map(r => (
            <button key={r.key} onClick={() => setRole(r.key)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full transition-all"
              style={{ background: role === r.key ? "#fff" : "transparent", color: role === r.key ? "var(--ink)" : "rgba(255,255,255,.75)", fontSize: 12.5, fontWeight: 600 }}>
              <r.icon size={13} strokeWidth={2.3} />{r.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  AGENCY: REQUEST LIST                                                   */
/* ---------------------------------------------------------------------- */

function AgencyList({ requests, setScreen, setActiveId }) {
  const mine = requests.filter(r => r.agency === DEMO_AGENCY).sort((a,b) => new Date(b.submittedAt) - new Date(a.submittedAt));
  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <div className="flex items-center justify-between mb-1 flex-wrap gap-3">
        <div>
          <h1 style={{ fontSize: 21, fontWeight: 700 }}>My Verification Requests</h1>
          <p style={{ fontSize: 13, color: "var(--slate)", marginTop: 3 }}>
            Signed in as <b>{DEMO_AGENCY}</b> — you can only see requests your agency submitted.
          </p>
        </div>
        <button className="evp-btn evp-btn-primary" onClick={() => setScreen("agency-form")}>
          <Plus size={15} /> New Verification Request
        </button>
      </div>

      <div className="evp-card mt-6 overflow-x-auto">
        {mine.length === 0 ? (
          <EmptyState icon={FileText} title="No requests yet" desc="Submit your first BGV request to NovaEdge Technologies using the button above." />
        ) : (
          <table className="evp-table">
            <thead><tr>
              <th>Request ID</th><th>Candidate</th><th>Client</th><th>Type</th><th>Priority</th><th>Status</th><th>Submitted</th><th></th>
            </tr></thead>
            <tbody>
              {mine.map(r => (
                <tr key={r.id}>
                  <td className="evp-mono" style={{ fontWeight: 600 }}>{r.id}</td>
                  <td style={{ fontWeight: 600 }}>{r.candidateName}</td>
                  <td>{r.client}</td>
                  <td>{TYPE_LABEL[r.type]}</td>
                  <td><PriorityBadge priority={r.priority} /></td>
                  <td><StatusBadge status={r.status} /></td>
                  <td style={{ color: "var(--slate)" }}>{fmtDate(r.submittedAt)}</td>
                  <td>
                    {r.status === "awaiting_payment" ? (
                      <button className="evp-btn evp-btn-primary evp-btn-sm" onClick={() => { setActiveId(r.id); setScreen("agency-payment"); }}>Pay Now</button>
                    ) : r.status === "completed" ? (
                      <button className="evp-btn evp-btn-ghost evp-btn-sm" onClick={() => { setActiveId(r.id); setScreen("agency-report"); }}><Download size={13}/>Report</button>
                    ) : (
                      <button className="evp-btn evp-btn-ghost evp-btn-sm" onClick={() => { setActiveId(r.id); setScreen("agency-detail"); }}><Eye size={13}/>View</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

function AgencyDetail({ request, setScreen }) {
  if (!request) return null;
  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <button className="evp-btn evp-btn-ghost evp-btn-sm mb-5" onClick={() => setScreen("agency-list")}><ArrowLeft size={13}/>Back to my requests</button>
      <div className="flex items-center justify-between flex-wrap gap-3 mb-5">
        <div>
          <div className="evp-mono" style={{ fontSize: 12, color: "var(--slate)" }}>{request.id}</div>
          <h1 style={{ fontSize: 19, fontWeight: 700 }}>{request.candidateName}</h1>
        </div>
        <StatusBadge status={request.status} />
      </div>

      {request.status === "clarification" && (
        <div className="evp-card p-4 mb-4" style={{ background: "#FFF8EC", borderColor: "#F3DBA8" }}>
          <div className="flex items-center gap-2 mb-1"><AlertTriangle size={14} color="var(--amber)"/><b style={{ fontSize: 13 }}>HR requested clarification</b></div>
          <p style={{ fontSize: 12.5, color: "var(--slate)" }}>{request.clarificationNote}</p>
        </div>
      )}
      {request.status === "rejected" && (
        <div className="evp-card p-4 mb-4" style={{ background: "var(--crimson-bg)", borderColor: "#F3C7C2" }}>
          <div className="flex items-center gap-2 mb-1"><XCircle size={14} color="var(--crimson)"/><b style={{ fontSize: 13 }}>Request rejected</b></div>
          <p style={{ fontSize: 12.5, color: "var(--slate)" }}>{request.rejectReason}</p>
        </div>
      )}

      <SectionCard icon={FileText} title="Submitted details">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div><div className="evp-label">Client / new employer</div>{request.client}</div>
          <div><div className="evp-label">Employee ID</div><span className="evp-mono">{request.employeeId}</span></div>
          <div><div className="evp-label">Claimed designation</div>{request.claimedDesignation}</div>
          <div><div className="evp-label">Verification type</div>{TYPE_LABEL[request.type]}</div>
          <div><div className="evp-label">Date of joining (claimed)</div>{fmtDate(request.claimedDoj)}</div>
          <div><div className="evp-label">Date of leaving (claimed)</div>{fmtDate(request.claimedDol)}</div>
        </div>
      </SectionCard>
      <div className="h-4" />
      <SectionCard icon={CreditCard} title="Payment">
        <div className="flex justify-between text-sm mb-1"><span style={{ color: "var(--slate)" }}>Verification fee</span><span>{formatINR(request.fee)}</span></div>
        <div className="flex justify-between text-sm mb-1"><span style={{ color: "var(--slate)" }}>GST</span><span>{formatINR(request.gst)}</span></div>
        <div className="flex justify-between text-sm pt-2 mt-1" style={{ borderTop: "1px solid var(--line)", fontWeight: 700 }}><span>Total paid</span><span>{formatINR(request.total)}</span></div>
      </SectionCard>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  AGENCY: REQUEST FORM                                                   */
/* ---------------------------------------------------------------------- */

function AgencyForm({ settings, setScreen, addRequest }) {
  const [f, setF] = useState({
    agency: DEMO_AGENCY, requesterName: "", requesterEmail: "", client: "",
    candidateName: "", employeeId: "", claimedDoj: "", claimedDol: "", claimedDesignation: "",
    questions: [], consentGiven: false, consentFile: "", type: "employee_details", priority: "standard",
  });
  const [errors, setErrors] = useState({});
  const fee = calcFee(settings, f.type, f.priority);

  const toggleQ = (q) => setF(s => ({ ...s, questions: s.questions.includes(q) ? s.questions.filter(x => x !== q) : [...s.questions, q] }));

  const validate = () => {
    const e = {};
    if (!f.requesterName) e.requesterName = "Required";
    if (!f.requesterEmail || !f.requesterEmail.includes("@")) e.requesterEmail = "Enter a valid official email";
    if (!f.client) e.client = "Required";
    if (!f.candidateName) e.candidateName = "Required";
    if (!f.employeeId) e.employeeId = "Required";
    if (!f.claimedDesignation) e.claimedDesignation = "Required";
    if (!f.consentGiven || !f.consentFile) e.consent = "Candidate consent must be confirmed and uploaded before submitting";
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const submit = () => {
    if (!validate()) return;
    const id = nextReqId();
    const req = {
      id, ...f, status: "awaiting_payment", submittedAt: new Date().toISOString(), paidAt: null,
      fee: fee.fee, gst: fee.gst, total: fee.total,
      ...(f.type === "physical" ? { physical: { address: "", contact: "", visitDate: "", visitStatus: "", notes: "", evidence: "" } } : {}),
    };
    addRequest(req);
    setScreen("agency-payment", id);
  };

  const isFreeEmail = f.requesterEmail && /@(gmail|yahoo|hotmail|outlook)\./i.test(f.requesterEmail);

  return (
    <div className="max-w-4xl mx-auto px-5 py-8">
      <button className="evp-btn evp-btn-ghost evp-btn-sm mb-5" onClick={() => setScreen("agency-list")}><ArrowLeft size={13}/>Cancel</button>
      <h1 style={{ fontSize: 21, fontWeight: 700 }}>BGV Verification Request</h1>
      <p style={{ fontSize: 13, color: "var(--slate)", marginTop: 3, marginBottom: 22 }}>All fields marked with * are required. Only what's needed to verify employment is collected here.</p>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-5">

          <SectionCard icon={Building2} title="Requesting agency">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="BGV agency / company" required><input className="evp-input" value={f.agency} onChange={e => setF({ ...f, agency: e.target.value })} /></Field>
              <Field label="New employer / client" required hint={errors.client}><input className="evp-input" placeholder="e.g. Finlytics Corp" value={f.client} onChange={e => setF({ ...f, client: e.target.value })} style={errors.client ? { borderColor: "var(--crimson)" } : {}} /></Field>
              <Field label="Requester name" required hint={errors.requesterName}><input className="evp-input" value={f.requesterName} onChange={e => setF({ ...f, requesterName: e.target.value })} style={errors.requesterName ? { borderColor: "var(--crimson)" } : {}} /></Field>
              <Field label="Requester official email" required hint={errors.requesterEmail || (isFreeEmail ? "This looks like a personal email address — an official work email is preferred." : "")}>
                <input className="evp-input" type="email" placeholder="name@agency.com" value={f.requesterEmail} onChange={e => setF({ ...f, requesterEmail: e.target.value })} style={errors.requesterEmail ? { borderColor: "var(--crimson)" } : {}} />
              </Field>
            </div>
          </SectionCard>

          <SectionCard icon={User} title="Candidate details">
            <div className="grid sm:grid-cols-2 gap-4">
              <Field label="Candidate name" required hint={errors.candidateName}><input className="evp-input" value={f.candidateName} onChange={e => setF({ ...f, candidateName: e.target.value })} style={errors.candidateName ? { borderColor: "var(--crimson)" } : {}} /></Field>
              <Field label="Employee ID" required hint={errors.employeeId || "As it appears on the candidate's relieving / experience letter"}><input className="evp-input evp-mono" placeholder="NE-XXXXX" value={f.employeeId} onChange={e => setF({ ...f, employeeId: e.target.value })} style={errors.employeeId ? { borderColor: "var(--crimson)" } : {}} /></Field>
              <Field label="Date of joining (claimed)"><input className="evp-input" type="date" value={f.claimedDoj} onChange={e => setF({ ...f, claimedDoj: e.target.value })} /></Field>
              <Field label="Date of leaving (claimed)" hint="Leave blank if candidate is currently employed"><input className="evp-input" type="date" value={f.claimedDol} onChange={e => setF({ ...f, claimedDol: e.target.value })} /></Field>
              <div className="sm:col-span-2">
                <Field label="Last designation (claimed)" required hint={errors.claimedDesignation}><input className="evp-input" value={f.claimedDesignation} onChange={e => setF({ ...f, claimedDesignation: e.target.value })} style={errors.claimedDesignation ? { borderColor: "var(--crimson)" } : {}} /></Field>
              </div>
            </div>
          </SectionCard>

          <SectionCard icon={ShieldCheck} title="Verification questions">
            <p style={{ fontSize: 12.5, color: "var(--slate)", marginBottom: 10 }}>Select what you'd like NovaEdge HR to confirm.</p>
            <div className="flex flex-col gap-2">
              {VERIFICATION_QUESTION_OPTIONS.map(q => (
                <label key={q} className="flex items-center gap-2.5 cursor-pointer" style={{ fontSize: 13 }}>
                  <input type="checkbox" checked={f.questions.includes(q)} onChange={() => toggleQ(q)} />
                  {q}
                </label>
              ))}
            </div>
          </SectionCard>

          <SectionCard icon={Lock} title="Candidate authorization / consent">
            <label className="flex items-start gap-2.5 cursor-pointer mb-3" style={{ fontSize: 13 }}>
              <input type="checkbox" className="mt-0.5" checked={f.consentGiven} onChange={e => setF({ ...f, consentGiven: e.target.checked })} />
              <span>I confirm the candidate has given written consent for NovaEdge Technologies to disclose employment verification details to <b>{f.agency || "this agency"}</b>.</span>
            </label>
            <label className="evp-btn evp-btn-ghost evp-btn-sm" style={{ cursor: "pointer" }}>
              <Upload size={13} /> {f.consentFile || "Upload consent document"}
              <input type="file" className="hidden" onChange={e => setF({ ...f, consentFile: e.target.files?.[0]?.name || "consent-document.pdf" })} />
            </label>
            {errors.consent && <p style={{ fontSize: 11.5, color: "var(--crimson)", marginTop: 8 }}>{errors.consent}</p>}
          </SectionCard>

          <SectionCard icon={FileText} title="Verification type">
            <div className="grid sm:grid-cols-3 gap-3">
              {VERIFICATION_TYPES.map(t => (
                <div key={t.key} className={`evp-radio-card ${f.type === t.key ? "sel" : ""}`} onClick={() => setF({ ...f, type: t.key })}>
                  <t.icon size={16} color={f.type === t.key ? "var(--brand)" : "var(--slate)"} />
                  <div style={{ fontWeight: 700, fontSize: 12.5, marginTop: 7 }}>{t.label}</div>
                  <div style={{ fontSize: 11.5, color: "var(--slate)", marginTop: 3 }}>{t.desc}</div>
                </div>
              ))}
            </div>
          </SectionCard>

          <SectionCard icon={Clock} title="Priority">
            <div className="grid sm:grid-cols-3 gap-3">
              {PRIORITIES.map(p => (
                <div key={p.key} className={`evp-radio-card ${f.priority === p.key ? "sel" : ""}`} onClick={() => setF({ ...f, priority: p.key })}>
                  <div style={{ fontWeight: 700, fontSize: 12.5 }}>{p.label}</div>
                  <div style={{ fontSize: 11.5, color: "var(--slate)", marginTop: 4 }}>{settings.turnaround[p.key]}</div>
                  <div className="evp-mono" style={{ fontSize: 12.5, marginTop: 7, fontWeight: 600 }}>{formatINR(settings.pricing[f.type][p.key])}</div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        {/* Fee summary sidebar */}
        <div>
          <div className="evp-card p-5 sticky top-5">
            <h3 style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 12 }}>Fee summary</h3>
            <div className="flex justify-between text-sm mb-2"><span style={{ color: "var(--slate)" }}>{TYPE_LABEL[f.type]}</span></div>
            <div className="flex justify-between text-sm mb-2"><span style={{ color: "var(--slate)" }}>Verification fee</span><span className="evp-mono">{formatINR(fee.fee)}</span></div>
            <div className="flex justify-between text-sm mb-2"><span style={{ color: "var(--slate)" }}>GST ({settings.gstPercent}%)</span><span className="evp-mono">{formatINR(fee.gst)}</span></div>
            <div className="flex justify-between pt-3 mt-2" style={{ borderTop: "1px solid var(--line)" }}>
              <span style={{ fontWeight: 700, fontSize: 14 }}>Total</span>
              <span className="evp-mono" style={{ fontWeight: 700, fontSize: 15 }}>{formatINR(fee.total)}</span>
            </div>
            <div className="flex items-center gap-2 mt-4 px-3 py-2.5 rounded-lg" style={{ background: "var(--brand-bg)" }}>
              <Clock size={14} color="var(--brand-2)" />
              <span style={{ fontSize: 12, color: "var(--brand-2)", fontWeight: 600 }}>Turnaround: {settings.turnaround[f.priority]}</span>
            </div>
            <button className="evp-btn evp-btn-primary w-full justify-center mt-5" onClick={submit}>Continue to Payment <ChevronRight size={14}/></button>
            <p style={{ fontSize: 11, color: "var(--slate-2)", marginTop: 10, textAlign: "center" }}>Processing fees are payable by the requesting agency, per NovaEdge policy.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  AGENCY: PAYMENT                                                        */
/* ---------------------------------------------------------------------- */

function AgencyPayment({ request, setScreen, markPaid }) {
  const [method, setMethod] = useState("upi");
  const [paying, setPaying] = useState(false);
  if (!request) return null;

  const pay = () => {
    setPaying(true);
    setTimeout(() => { markPaid(request.id); setPaying(false); setScreen("agency-success"); }, 1300);
  };

  return (
    <div className="max-w-xl mx-auto px-5 py-8">
      <button className="evp-btn evp-btn-ghost evp-btn-sm mb-5" onClick={() => setScreen("agency-list")}><ArrowLeft size={13}/>Back</button>
      <h1 style={{ fontSize: 20, fontWeight: 700 }}>Order Summary</h1>
      <p style={{ fontSize: 13, color: "var(--slate)", marginTop: 3, marginBottom: 20 }}>Request {request.id} · {request.candidateName}</p>

      <div className="evp-card p-5">
        <div className="flex justify-between text-sm mb-2"><span style={{ color: "var(--slate)" }}>Verification type</span><span>{TYPE_LABEL[request.type]}</span></div>
        <div className="flex justify-between text-sm mb-2"><span style={{ color: "var(--slate)" }}>Priority</span><PriorityBadge priority={request.priority} /></div>
        <div className="flex justify-between text-sm mb-2"><span style={{ color: "var(--slate)" }}>Expected turnaround</span><span style={{ fontWeight: 600 }}>{request.__turnaround}</span></div>
        <div className="h-px my-3" style={{ background: "var(--line)" }} />
        <div className="flex justify-between text-sm mb-1"><span style={{ color: "var(--slate)" }}>Verification fee</span><span className="evp-mono">{formatINR(request.fee)}</span></div>
        <div className="flex justify-between text-sm mb-1"><span style={{ color: "var(--slate)" }}>GST</span><span className="evp-mono">{formatINR(request.gst)}</span></div>
        <div className="flex justify-between pt-2 mt-2" style={{ borderTop: "1px solid var(--line)" }}>
          <span style={{ fontWeight: 700 }}>Total payable</span><span className="evp-mono" style={{ fontWeight: 700, fontSize: 16 }}>{formatINR(request.total)}</span>
        </div>
      </div>

      <div className="evp-card p-5 mt-4">
        <h3 style={{ fontSize: 13, fontWeight: 700, marginBottom: 10 }}>Payment method</h3>
        <div className="grid grid-cols-3 gap-2">
          {[["upi","UPI"],["card","Card"],["netbanking","Net Banking"]].map(([k,l]) => (
            <div key={k} className={`evp-radio-card ${method===k?"sel":""}`} style={{ textAlign: "center", padding: 12 }} onClick={() => setMethod(k)}>
              <span style={{ fontSize: 12.5, fontWeight: 600 }}>{l}</span>
            </div>
          ))}
        </div>
        <button className="evp-btn evp-btn-primary w-full justify-center mt-4" onClick={pay} disabled={paying}>
          {paying ? "Processing payment…" : <>Pay Now — {formatINR(request.total)}</>}
        </button>
        <p className="flex items-center gap-1.5 justify-center mt-3" style={{ fontSize: 11, color: "var(--slate-2)" }}>
          <Lock size={11} /> Mock payment gateway for prototype — built for future Razorpay integration.
        </p>
      </div>

      <div className="flex items-start gap-2 mt-4 px-3.5 py-3 rounded-xl" style={{ background: "var(--amber-bg)" }}>
        <AlertTriangle size={14} color="var(--amber)" className="mt-0.5" />
        <p style={{ fontSize: 11.5, color: "#7A5100" }}>Payment confirms your request for HR review only. Employee information is <b>never</b> released automatically on payment — an HR reviewer must approve the result first.</p>
      </div>
    </div>
  );
}

function AgencySuccess({ request, setScreen }) {
  if (!request) return null;
  return (
    <div className="max-w-lg mx-auto px-5 py-16 text-center">
      <div className="flex justify-center mb-5"><Seal size={72} tone="seal"><CheckCircle2 size={32} strokeWidth={2}/></Seal></div>
      <h1 style={{ fontSize: 21, fontWeight: 700 }}>Payment successful</h1>
      <p style={{ fontSize: 13.5, color: "var(--slate)", marginTop: 6 }}>Request <b className="evp-mono">{request.id}</b> is now <b>Awaiting HR Verification</b>.</p>
      <div className="evp-card p-4 mt-6 text-left">
        <div className="flex justify-between text-sm mb-1"><span style={{ color: "var(--slate)" }}>Candidate</span><span style={{ fontWeight: 600 }}>{request.candidateName}</span></div>
        <div className="flex justify-between text-sm mb-1"><span style={{ color: "var(--slate)" }}>Amount paid</span><span className="evp-mono">{formatINR(request.total)}</span></div>
        <div className="flex justify-between text-sm"><span style={{ color: "var(--slate)" }}>Expected turnaround</span><span style={{ fontWeight: 600 }}>{request.__turnaround}</span></div>
      </div>
      <p style={{ fontSize: 12, color: "var(--slate-2)", marginTop: 14 }}>You'll be able to download the verification report here once HR approves the result.</p>
      <button className="evp-btn evp-btn-primary mt-6" onClick={() => setScreen("agency-list")}>Go to My Requests</button>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  AGENCY / SHARED: REPORT VIEW                                           */
/* ---------------------------------------------------------------------- */

function ReportView({ request, settings, setScreen, backScreen }) {
  if (!request) return null;
  const rec = EMPLOYMENT_RECORDS[request.employeeId];
  return (
    <div className="max-w-3xl mx-auto px-5 py-8">
      <div className="flex items-center justify-between mb-5 no-print">
        <button className="evp-btn evp-btn-ghost evp-btn-sm" onClick={() => setScreen(backScreen)}><ArrowLeft size={13}/>Back</button>
        <button className="evp-btn evp-btn-seal" onClick={() => window.print()}><Download size={14}/>Secure Download (PDF)</button>
      </div>

      <div className="evp-card p-8" id="report-doc">
        <div className="flex items-center justify-between pb-5 mb-5" style={{ borderBottom: "2px solid var(--ink)" }}>
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-full flex items-center justify-center" style={{ background: "var(--ink)", color: "#fff", fontWeight: 700, fontSize: 13 }}>{settings.company.initials}</div>
            <div>
              <div style={{ fontWeight: 700, fontSize: 15 }}>{settings.company.name}</div>
              <div style={{ fontSize: 11, color: "var(--slate)" }}>HR Shared Services — Employment Verification</div>
            </div>
          </div>
          <VerifyFrame vid={request.verificationId} />
        </div>

        <h1 style={{ fontSize: 18, fontWeight: 700, textAlign: "center", marginBottom: 2 }}>Employment Verification Report</h1>
        <p className="evp-mono" style={{ fontSize: 11.5, color: "var(--slate)", textAlign: "center", marginBottom: 24 }}>Verification ID: {request.verificationId || "—"}</p>

        <div className="grid grid-cols-2 gap-x-6 gap-y-4 text-sm mb-6">
          <div><div className="evp-label">Candidate name</div><span style={{ fontWeight: 600 }}>{request.candidateName}</span></div>
          <div><div className="evp-label">Employee ID</div><span className="evp-mono">{request.employeeId}</span></div>
          <div><div className="evp-label">Designation</div>{rec?.designation || request.claimedDesignation}</div>
          <div><div className="evp-label">Verification type</div>{TYPE_LABEL[request.type]}</div>
          <div><div className="evp-label">Date of joining</div>{fmtDate(rec?.doj || request.claimedDoj)}</div>
          <div><div className="evp-label">Date of leaving</div>{rec?.dol ? fmtDate(rec.dol) : "Currently employed"}</div>
          <div><div className="evp-label">Verification date</div>{fmtDate(request.verifiedAt)}</div>
          <div><div className="evp-label">Requested by</div>{request.agency}</div>
        </div>

        <div className="p-4 rounded-xl mb-6" style={{ background: "var(--seal-bg)" }}>
          <div className="flex items-center gap-2"><CheckCircle2 size={16} color="var(--seal)"/><span style={{ fontWeight: 700, fontSize: 13.5, color: "#0B7A54" }}>Result: {request.result || "Verified"}</span></div>
        </div>

        <p style={{ fontSize: 11, color: "var(--slate-2)", lineHeight: 1.6 }}>
          This report is issued at the request of {request.agency} for {request.client}, based on candidate consent on file
          and internal HR records of {settings.company.name}. This document is confidential and intended solely for the requesting
          organization. Fields not explicitly authorized for disclosure under company policy have been withheld.
        </p>
        <div className="flex items-center justify-between mt-8 pt-4" style={{ borderTop: "1px dashed var(--line)" }}>
          <span style={{ fontSize: 10.5, color: "var(--slate-2)" }}>Generated by {settings.company.name} Employment Verification Portal</span>
          <span className="evp-mono" style={{ fontSize: 10.5, color: "var(--slate-2)" }}>{fmtDateTime(new Date().toISOString())}</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  HR DASHBOARD                                                           */
/* ---------------------------------------------------------------------- */

const HR_TABS = [
  { key: "new", label: "New Requests", filter: r => r.status === "awaiting_payment" && false }, // placeholder replaced below
];

function hrTabFilter(tab, r) {
  switch (tab) {
    case "new": return r.status === "awaiting_payment" && isRecent(r.submittedAt);
    case "awaiting_payment": return r.status === "awaiting_payment";
    case "paid": return r.status === "paid" || r.status === "clarification";
    case "high": return r.priority === "high" && r.status !== "completed" && r.status !== "rejected";
    case "completed": return r.status === "completed" || r.status === "rejected";
    default: return true;
  }
}
function isRecent(iso) {
  const days = (Date.now() - new Date(iso).getTime()) / 86400000;
  return days <= 3;
}

function HrDashboard({ requests, settings, setScreen, setActiveId }) {
  const [tab, setTab] = useState("paid");
  const [query, setQuery] = useState("");

  const counts = {
    new: requests.filter(r => hrTabFilter("new", r)).length,
    awaiting_payment: requests.filter(r => hrTabFilter("awaiting_payment", r)).length,
    paid: requests.filter(r => hrTabFilter("paid", r)).length,
    high: requests.filter(r => hrTabFilter("high", r)).length,
    completed: requests.filter(r => hrTabFilter("completed", r)).length,
  };
  const revenue = requests.filter(r => ["paid","clarification","completed"].includes(r.status)).reduce((s, r) => s + r.total, 0);

  const tabs = [
    { key: "new", label: "New Requests", count: counts.new },
    { key: "awaiting_payment", label: "Awaiting Payment", count: counts.awaiting_payment },
    { key: "paid", label: "Paid / Pending Verification", count: counts.paid },
    { key: "high", label: "High Priority", count: counts.high },
    { key: "completed", label: "Completed", count: counts.completed },
  ];

  let rows = requests.filter(r => hrTabFilter(tab, r));
  if (query) {
    const q = query.toLowerCase();
    rows = rows.filter(r => r.candidateName.toLowerCase().includes(q) || r.id.toLowerCase().includes(q) || r.employeeId.toLowerCase().includes(q) || r.agency.toLowerCase().includes(q));
  }
  rows = rows.sort((a,b) => new Date(b.submittedAt) - new Date(a.submittedAt));

  const stats = [
    { label: "New Requests", value: counts.new, icon: FileText, tone: "brand" },
    { label: "Awaiting Payment", value: counts.awaiting_payment, icon: Clock, tone: "amber" },
    { label: "Paid / Pending", value: counts.paid, icon: FileCheck2, tone: "brand" },
    { label: "High Priority", value: counts.high, icon: AlertTriangle, tone: "crimson" },
    { label: "Completed", value: counts.completed, icon: CheckCircle2, tone: "seal" },
    { label: "Revenue collected", value: formatINR(revenue), icon: IndianRupee, tone: "seal", isMoney: true },
  ];

  return (
    <div className="max-w-7xl mx-auto px-5 py-8">
      <h1 style={{ fontSize: 21, fontWeight: 700 }}>HR Verification Console</h1>
      <p style={{ fontSize: 13, color: "var(--slate)", marginTop: 3 }}>Reviewing requests across all BGV agencies and clients.</p>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mt-6">
        {stats.map(s => (
          <div key={s.label} className="evp-card p-4">
            <div className="flex items-center justify-between mb-2">
              <s.icon size={15} color={`var(--${s.tone})`} />
            </div>
            <div style={{ fontSize: s.isMoney ? 16 : 20, fontWeight: 700 }} className={s.isMoney ? "evp-mono" : ""}>{s.value}</div>
            <div style={{ fontSize: 11, color: "var(--slate)", marginTop: 2 }}>{s.label}</div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between mt-7 mb-3 flex-wrap gap-3">
        <div className="flex items-center gap-5 flex-wrap">
          {tabs.map(t => (
            <div key={t.key} className={`evp-tab ${tab === t.key ? "active" : ""}`} onClick={() => setTab(t.key)}>
              {t.label} <span className="evp-mono" style={{ opacity: .55 }}>({t.count})</span>
            </div>
          ))}
        </div>
        <div className="relative">
          <Search size={13} style={{ position: "absolute", left: 10, top: 10, color: "var(--slate-2)" }} />
          <input className="evp-input" style={{ paddingLeft: 30, width: 220 }} placeholder="Search candidate, ID, agency…" value={query} onChange={e => setQuery(e.target.value)} />
        </div>
      </div>

      <div className="evp-card overflow-x-auto">
        {rows.length === 0 ? (
          <EmptyState icon={Search} title="Nothing here" desc="No requests currently match this view." />
        ) : (
          <table className="evp-table">
            <thead><tr>
              <th>Request ID</th><th>Agency</th><th>Candidate</th><th>Client</th><th>Type</th><th>Priority</th><th>Status</th><th>Submitted</th><th></th>
            </tr></thead>
            <tbody>
              {rows.map(r => (
                <tr key={r.id}>
                  <td className="evp-mono" style={{ fontWeight: 600 }}>{r.id}</td>
                  <td>{r.agency}</td>
                  <td style={{ fontWeight: 600 }}>{r.candidateName}</td>
                  <td>{r.client}</td>
                  <td>{TYPE_LABEL[r.type]}</td>
                  <td><PriorityBadge priority={r.priority} /></td>
                  <td><StatusBadge status={r.status} /></td>
                  <td style={{ color: "var(--slate)" }}>{fmtDate(r.submittedAt)}</td>
                  <td><button className="evp-btn evp-btn-ghost evp-btn-sm" onClick={() => { setActiveId(r.id); setScreen("hr-detail"); }}><Eye size={13}/>Review</button></td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  HR DETAIL / REVIEW                                                     */
/* ---------------------------------------------------------------------- */

function CompareRow({ label, claimed, actual }) {
  const match = (claimed || "") === (actual || "") || (!claimed && !actual);
  return (
    <div className="grid grid-cols-3 gap-3 items-center py-2" style={{ borderBottom: "1px solid var(--line-2)", fontSize: 12.5 }}>
      <div style={{ color: "var(--slate)" }}>{label}</div>
      <div>{claimed || "—"}</div>
      <div className="flex items-center gap-1.5">
        {actual || "—"}
        {match ? <CheckCircle2 size={13} color="var(--seal)" /> : <AlertCircle size={13} color="var(--crimson)" />}
      </div>
    </div>
  );
}

function HrDetail({ request, settings, setScreen, updateRequest, addAudit, auditLog }) {
  const [physical, setPhysical] = useState(request?.physical || { address: "", contact: "", visitDate: "", visitStatus: "", notes: "", evidence: "" });
  const [note, setNote] = useState("");
  const [confirmAction, setConfirmAction] = useState(null);

  useEffect(() => { setPhysical(request?.physical || { address: "", contact: "", visitDate: "", visitStatus: "", notes: "", evidence: "" }); setNote(""); setConfirmAction(null); }, [request?.id]);

  if (!request) return null;
  const rec = EMPLOYMENT_RECORDS[request.employeeId];
  const isPhysical = request.type === "physical";
  const physicalComplete = !isPhysical || (physical.address && physical.contact && physical.visitDate && physical.visitStatus);
  const thisLog = auditLog.filter(a => a.requestId === request.id);

  const savePhysical = () => { updateRequest(request.id, { physical }); addAudit(request.id, "HR updated physical verification details"); };

  const doApprove = () => {
    if (isPhysical && !physicalComplete) { setConfirmAction("needPhysical"); return; }
    const vid = `EVR-${Math.floor(500000 + Math.random()*400000)}`;
    updateRequest(request.id, { status: "completed", result: "Verified — details match company records", verifiedAt: new Date().toISOString(), verificationId: vid, physical: isPhysical ? physical : request.physical });
    addAudit(request.id, "HR approved and generated verification report");
    setConfirmAction(null);
    setScreen("hr-report");
  };
  const doClarify = () => {
    if (!note.trim()) { setConfirmAction("needNote"); return; }
    updateRequest(request.id, { status: "clarification", clarificationNote: note });
    addAudit(request.id, `HR requested clarification: "${note}"`);
    setConfirmAction(null);
  };
  const doReject = () => {
    if (!note.trim()) { setConfirmAction("needNote"); return; }
    updateRequest(request.id, { status: "rejected", rejectReason: note });
    addAudit(request.id, `HR rejected request: "${note}"`);
    setConfirmAction(null);
  };

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <button className="evp-btn evp-btn-ghost evp-btn-sm mb-5" onClick={() => setScreen("hr-dashboard")}><ArrowLeft size={13}/>Back to console</button>

      <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
        <div>
          <div className="evp-mono" style={{ fontSize: 12, color: "var(--slate)" }}>{request.id}</div>
          <h1 style={{ fontSize: 20, fontWeight: 700 }}>{request.candidateName}</h1>
        </div>
        <div className="flex items-center gap-2">
          <PriorityBadge priority={request.priority} /><StatusBadge status={request.status} />
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 flex flex-col gap-5">

          <div className="grid sm:grid-cols-2 gap-5">
            <SectionCard icon={Building2} title="Requester & agency">
              <div className="flex flex-col gap-2 text-sm">
                <div><span style={{ color: "var(--slate)" }}>Agency: </span><b>{request.agency}</b></div>
                <div><span style={{ color: "var(--slate)" }}>Requester: </span>{request.requesterName}</div>
                <div><span style={{ color: "var(--slate)" }}>Email: </span>{request.requesterEmail}</div>
                <div><span style={{ color: "var(--slate)" }}>Client / new employer: </span>{request.client}</div>
              </div>
            </SectionCard>
            <SectionCard icon={CreditCard} title="Payment">
              <div className="flex justify-between text-sm mb-1"><span style={{ color: "var(--slate)" }}>Fee</span><span>{formatINR(request.fee)}</span></div>
              <div className="flex justify-between text-sm mb-1"><span style={{ color: "var(--slate)" }}>GST</span><span>{formatINR(request.gst)}</span></div>
              <div className="flex justify-between text-sm pt-1.5 mt-1" style={{ borderTop: "1px solid var(--line)", fontWeight: 700 }}><span>Total</span><span>{formatINR(request.total)}</span></div>
              <div className="mt-2" style={{ fontSize: 11.5, color: "var(--slate)" }}>Paid on {fmtDateTime(request.paidAt)}</div>
            </SectionCard>
          </div>

          <SectionCard icon={Lock} title="Candidate authorization">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2" style={{ fontSize: 13 }}>
                {request.consentGiven ? <CheckCircle2 size={15} color="var(--seal)"/> : <XCircle size={15} color="var(--crimson)"/>}
                Consent {request.consentGiven ? "confirmed by requester" : "not confirmed"}
              </div>
              <span className="evp-btn evp-btn-ghost evp-btn-sm" style={{ cursor: "default" }}><FileText size={12}/>{request.consentFile}</span>
            </div>
            <div className="mt-3">
              <div className="evp-label">Verification questions requested</div>
              <ul style={{ fontSize: 12.5, color: "var(--text)", paddingLeft: 16, listStyle: "disc" }}>
                {request.questions?.map(q => <li key={q}>{q}</li>)}
              </ul>
            </div>
          </SectionCard>

          <SectionCard icon={Landmark} title="Company employment records vs. submitted claim">
            <div className="grid grid-cols-3 gap-3 pb-2 mb-1" style={{ fontSize: 11, fontWeight: 700, color: "var(--slate-2)", textTransform: "uppercase" }}>
              <div>Field</div><div>Claimed (by requester)</div><div>NovaEdge HRIS record</div>
            </div>
            {!rec || rec.status === "No record found" ? (
              <div className="flex items-center gap-2 py-3" style={{ color: "var(--crimson)", fontSize: 13 }}>
                <AlertCircle size={15} /> No matching employment record found for Employee ID {request.employeeId}.
              </div>
            ) : (
              <>
                <CompareRow label="Employee ID" claimed={request.employeeId} actual={request.employeeId} />
                <CompareRow label="Date of joining" claimed={fmtDate(request.claimedDoj)} actual={fmtDate(rec.doj)} />
                <CompareRow label="Date of leaving" claimed={request.claimedDol ? fmtDate(request.claimedDol) : "Current"} actual={rec.dol ? fmtDate(rec.dol) : "Current"} />
                <CompareRow label="Designation" claimed={request.claimedDesignation} actual={rec.designation} />
              </>
            )}
          </SectionCard>

          {isPhysical && (
            <SectionCard icon={MapPin} title="Physical verification" right={<span className="badge badge-newreq">Separate workflow</span>}>
              <div className="grid sm:grid-cols-2 gap-4">
                <Field label="Verification address" required><input className="evp-input" value={physical.address} onChange={e => setPhysical({ ...physical, address: e.target.value })} /></Field>
                <Field label="Contact person" required><input className="evp-input" value={physical.contact} onChange={e => setPhysical({ ...physical, contact: e.target.value })} /></Field>
                <Field label="Visit date" required><input className="evp-input" type="date" value={physical.visitDate} onChange={e => setPhysical({ ...physical, visitDate: e.target.value })} /></Field>
                <Field label="Visit status" required>
                  <select className="evp-input" value={physical.visitStatus} onChange={e => setPhysical({ ...physical, visitStatus: e.target.value })}>
                    <option value="">Select status</option>
                    <option>Visited — Confirmed</option>
                    <option>Visited — Discrepancy found</option>
                    <option>Scheduled</option>
                    <option>Unable to verify</option>
                  </select>
                </Field>
                <div className="sm:col-span-2">
                  <Field label="Physical verification notes"><textarea className="evp-input" rows={3} value={physical.notes} onChange={e => setPhysical({ ...physical, notes: e.target.value })} /></Field>
                </div>
                <div>
                  <label className="evp-label">Evidence / photo upload</label>
                  <label className="evp-btn evp-btn-ghost evp-btn-sm" style={{ cursor: "pointer" }}>
                    <Camera size={13}/> {physical.evidence || "Attach photo evidence"}
                    <input type="file" className="hidden" onChange={e => setPhysical({ ...physical, evidence: e.target.files?.[0]?.name || "site-visit-photo.jpg" })} />
                  </label>
                </div>
              </div>
              <button className="evp-btn evp-btn-ghost evp-btn-sm mt-4" onClick={savePhysical}><Save size={12}/>Save physical verification details</button>
            </SectionCard>
          )}

          <SectionCard icon={History} title="Audit log for this request">
            {thisLog.length === 0 ? <p style={{ fontSize: 12.5, color: "var(--slate-2)" }}>No activity yet.</p> :
              <div className="flex flex-col gap-2.5">
                {thisLog.map(a => (
                  <div key={a.id} className="flex gap-3" style={{ fontSize: 12 }}>
                    <span className="evp-mono" style={{ color: "var(--slate-2)", minWidth: 128 }}>{fmtDateTime(a.at)}</span>
                    <span>{a.action}</span>
                  </div>
                ))}
              </div>}
          </SectionCard>
        </div>

        {/* Decision panel */}
        <div>
          <div className="evp-card p-5 sticky top-5">
            <h3 style={{ fontSize: 13.5, fontWeight: 700, marginBottom: 4 }}>Verification decision</h3>
            <p style={{ fontSize: 11.5, color: "var(--slate)", marginBottom: 12 }}>Payment alone never releases candidate information — approval is required.</p>

            {request.status === "completed" ? (
              <div className="flex items-center gap-2 p-3 rounded-lg" style={{ background: "var(--seal-bg)" }}>
                <CheckCircle2 size={15} color="var(--seal)" />
                <span style={{ fontSize: 12.5, fontWeight: 600, color: "#0B7A54" }}>Approved · Report {request.verificationId}</span>
              </div>
            ) : request.status === "rejected" ? (
              <div className="flex items-center gap-2 p-3 rounded-lg" style={{ background: "var(--crimson-bg)" }}>
                <XCircle size={15} color="var(--crimson)" />
                <span style={{ fontSize: 12.5, fontWeight: 600, color: "var(--crimson)" }}>Rejected</span>
              </div>
            ) : (
              <>
                <Field label="Note (required for clarification / rejection)">
                  <textarea className="evp-input" rows={3} value={note} onChange={e => setNote(e.target.value)} placeholder="e.g. Leaving date mismatch — please confirm with candidate" />
                </Field>
                {confirmAction === "needNote" && <p style={{ fontSize: 11.5, color: "var(--crimson)", marginTop: 6 }}>A note is required for this action.</p>}
                {confirmAction === "needPhysical" && <p style={{ fontSize: 11.5, color: "var(--crimson)", marginTop: 6 }}>Complete required physical verification fields before approving.</p>}

                <div className="flex flex-col gap-2 mt-4">
                  <button className="evp-btn evp-btn-seal justify-center" onClick={doApprove}><CheckCircle2 size={14}/>Verify & Approve</button>
                  <button className="evp-btn evp-btn-ghost justify-center" onClick={doClarify}><MessageSquare size={14}/>Request Clarification</button>
                  <button className="evp-btn evp-btn-danger justify-center" onClick={doReject}><FileX2 size={14}/>Reject</button>
                </div>
              </>
            )}

            {request.status === "completed" && (
              <button className="evp-btn evp-btn-primary w-full justify-center mt-3" onClick={() => setScreen("hr-report")}><FileText size={14}/>View report</button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  ADMIN SETTINGS                                                         */
/* ---------------------------------------------------------------------- */

function AdminSettings({ settings, setSettings, notify }) {
  const [section, setSection] = useState("pricing");
  const [draft, setDraft] = useState(settings);
  useEffect(() => setDraft(settings), [settings]);

  const sections = [
    { key: "pricing", label: "Pricing & GST", icon: IndianRupee },
    { key: "turnaround", label: "Priority & Turnaround", icon: Clock },
    { key: "types", label: "Verification Types", icon: FileText },
    { key: "fields", label: "Disclosable Fields", icon: Eye },
    { key: "company", label: "Company & Branding", icon: Palette },
    { key: "email", label: "Email Templates", icon: Mail },
  ];

  const save = (patch) => { setSettings(s => ({ ...s, ...patch })); notify("Settings saved"); };

  return (
    <div className="max-w-6xl mx-auto px-5 py-8">
      <h1 style={{ fontSize: 21, fontWeight: 700 }}>Admin Settings</h1>
      <p style={{ fontSize: 13, color: "var(--slate)", marginTop: 3, marginBottom: 20 }}>Changes apply instantly across the agency portal and HR console.</p>

      <div className="grid lg:grid-cols-[220px_1fr] gap-6">
        <div className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-visible">
          {sections.map(s => (
            <div key={s.key} onClick={() => setSection(s.key)}
              className="flex items-center gap-2 px-3 py-2.5 rounded-lg cursor-pointer whitespace-nowrap"
              style={{ background: section === s.key ? "var(--ink)" : "transparent", color: section === s.key ? "#fff" : "var(--text)", fontSize: 13, fontWeight: 600 }}>
              <s.icon size={14} /> {s.label}
            </div>
          ))}
        </div>

        <div className="evp-card p-6">
          {section === "pricing" && (
            <div>
              <h3 style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 3 }}>Verification pricing</h3>
              <p style={{ fontSize: 12.5, color: "var(--slate)", marginBottom: 16 }}>Base fee in ₹, by verification type and priority.</p>
              <table className="evp-table">
                <thead><tr><th>Verification type</th><th>Standard</th><th>Medium</th><th>High</th></tr></thead>
                <tbody>
                  {VERIFICATION_TYPES.map(t => (
                    <tr key={t.key}>
                      <td style={{ fontWeight: 600 }}>{t.label}</td>
                      {PRIORITIES.map(p => (
                        <td key={p.key}>
                          <input className="evp-input evp-mono" style={{ width: 100 }} type="number"
                            value={draft.pricing[t.key][p.key]}
                            onChange={e => setDraft(d => ({ ...d, pricing: { ...d.pricing, [t.key]: { ...d.pricing[t.key], [p.key]: Number(e.target.value) } } }))} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="flex items-center gap-3 mt-5">
                <Field label="GST %"><input className="evp-input evp-mono" style={{ width: 90 }} type="number" value={draft.gstPercent} onChange={e => setDraft(d => ({ ...d, gstPercent: Number(e.target.value) }))} /></Field>
              </div>
              <div className="mt-3 p-3 rounded-lg" style={{ background: "var(--brand-bg)", fontSize: 12 }}>
                Example — Physical Check · High Priority: fee {formatINR(draft.pricing.physical.high)}, GST {formatINR(Math.round(draft.pricing.physical.high * draft.gstPercent/100))}, total {formatINR(draft.pricing.physical.high + Math.round(draft.pricing.physical.high * draft.gstPercent/100))}.
              </div>
              <button className="evp-btn evp-btn-primary mt-5" onClick={() => save({ pricing: draft.pricing, gstPercent: draft.gstPercent })}><Save size={14}/>Save pricing</button>
            </div>
          )}

          {section === "turnaround" && (
            <div>
              <h3 style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 16 }}>Priority levels & turnaround time</h3>
              <div className="flex flex-col gap-4">
                {PRIORITIES.map(p => (
                  <div key={p.key} className="flex items-center gap-4">
                    <div style={{ width: 140, fontWeight: 600, fontSize: 13 }}>{p.label}</div>
                    <input className="evp-input" value={draft.turnaround[p.key]} onChange={e => setDraft(d => ({ ...d, turnaround: { ...d.turnaround, [p.key]: e.target.value } }))} />
                  </div>
                ))}
              </div>
              <button className="evp-btn evp-btn-primary mt-5" onClick={() => save({ turnaround: draft.turnaround })}><Save size={14}/>Save turnaround times</button>
            </div>
          )}

          {section === "types" && (
            <div>
              <h3 style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 4 }}>Verification types offered</h3>
              <p style={{ fontSize: 12.5, color: "var(--slate)", marginBottom: 16 }}>These map directly to the pricing matrix and the requester's form.</p>
              <div className="flex flex-col gap-3">
                {VERIFICATION_TYPES.map(t => (
                  <div key={t.key} className="flex items-center gap-3 p-3 rounded-xl" style={{ border: "1px solid var(--line)" }}>
                    <t.icon size={16} color="var(--brand)" />
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 13 }}>{t.label}</div>
                      <div style={{ fontSize: 11.5, color: "var(--slate)" }}>{t.desc}</div>
                    </div>
                  </div>
                ))}
              </div>
              <p style={{ fontSize: 11.5, color: "var(--slate-2)", marginTop: 12 }}>Adding/removing types is available on request — this prototype ships with the three types defined in the BGV workflow.</p>
            </div>
          )}

          {section === "fields" && (
            <div>
              <h3 style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 4 }}>Fields that can be disclosed</h3>
              <p style={{ fontSize: 12.5, color: "var(--slate)", marginBottom: 16 }}>Controls what HR can share in a verification report, in line with data-minimization policy.</p>
              <div className="flex flex-col gap-2.5">
                {Object.entries(draft.disclosableFields).map(([k, v]) => (
                  <label key={k} className="flex items-center justify-between p-3 rounded-lg" style={{ border: "1px solid var(--line)" }}>
                    <span style={{ fontSize: 13 }}>{k}</span>
                    <input type="checkbox" checked={v} onChange={e => setDraft(d => ({ ...d, disclosableFields: { ...d.disclosableFields, [k]: e.target.checked } }))} />
                  </label>
                ))}
              </div>
              <button className="evp-btn evp-btn-primary mt-5" onClick={() => save({ disclosableFields: draft.disclosableFields })}><Save size={14}/>Save disclosure policy</button>
            </div>
          )}

          {section === "company" && (
            <div>
              <h3 style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 16 }}>Company details & branding</h3>
              <div className="grid sm:grid-cols-2 gap-4 max-w-md">
                <Field label="Company name"><input className="evp-input" value={draft.company.name} onChange={e => setDraft(d => ({ ...d, company: { ...d.company, name: e.target.value } }))} /></Field>
                <Field label="Logo initials"><input className="evp-input" maxLength={3} value={draft.company.initials} onChange={e => setDraft(d => ({ ...d, company: { ...d.company, initials: e.target.value.toUpperCase() } }))} /></Field>
              </div>
              <div className="flex items-center gap-3 mt-4">
                <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ background: "var(--ink)", color: "#fff", fontWeight: 700 }}>{draft.company.initials}</div>
                <span style={{ fontSize: 12.5, color: "var(--slate)" }}>Preview — used on reports and portal header</span>
              </div>
              <button className="evp-btn evp-btn-primary mt-5" onClick={() => save({ company: draft.company })}><Save size={14}/>Save company details</button>
            </div>
          )}

          {section === "email" && (
            <div>
              <h3 style={{ fontSize: 14.5, fontWeight: 700, marginBottom: 4 }}>HR response email template</h3>
              <p style={{ fontSize: 12.5, color: "var(--slate)", marginBottom: 14 }}>Sent to anyone who emails HR directly, redirecting them to the portal.</p>
              <Field label="Portal link" required><input className="evp-input" value={draft.portalLink} onChange={e => setDraft(d => ({ ...d, portalLink: e.target.value }))} /></Field>
              <div className="mt-4">
                <label className="evp-label">Email body</label>
                <textarea className="evp-input evp-mono" rows={12} value={draft.emailTemplate} onChange={e => setDraft(d => ({ ...d, emailTemplate: e.target.value }))} />
              </div>
              <button className="evp-btn evp-btn-primary mt-5" onClick={() => save({ emailTemplate: draft.emailTemplate, portalLink: draft.portalLink })}><Save size={14}/>Save template</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------------- */
/*  APP ROOT                                                               */
/* ---------------------------------------------------------------------- */

export default function App() {
  const [role, setRoleRaw] = useState("agency");
  const [screen, setScreenRaw] = useState("agency-list");
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [requests, setRequests] = useState(seedRequests);
  const [auditLog, setAuditLog] = useState([
    { id: "a1", requestId: "REQ-2026-0139", action: "HR approved and generated verification report", at: "2026-08-08T16:20:00" },
    { id: "a2", requestId: "REQ-2026-0140", action: "HR rejected request: \"No matching employment record found for Employee ID NE-99120.\"", at: "2026-08-04T10:05:00" },
    { id: "a3", requestId: "REQ-2026-0141", action: "HR requested clarification: \"Leaving date submitted does not match internal records.\"", at: "2026-08-17T09:40:00" },
  ]);
  const [activeId, setActiveId] = useState(null);
  const [toast, setToast] = useState(null);

  const notify = (msg) => { setToast(msg); setTimeout(() => setToast(null), 2200); };

  const setRole = (r) => { setRoleRaw(r); setScreenRaw(r === "agency" ? "agency-list" : r === "hr" ? "hr-dashboard" : "admin"); };
  const setScreen = (s, id) => { if (id) setActiveId(id); setScreenRaw(s); window.scrollTo({ top: 0 }); };

  const addRequest = (req) => { setRequests(rs => [...rs, { ...req, __turnaround: settings.turnaround[req.priority] }]); notify("Request submitted"); addAudit(req.id, `${req.agency} submitted a new ${TYPE_LABEL[req.type]} request`); };
  const updateRequest = (id, patch) => setRequests(rs => rs.map(r => r.id === id ? { ...r, ...patch } : r));
  const markPaid = (id) => { updateRequest(id, { status: "paid", paidAt: new Date().toISOString() }); addAudit(id, "Payment received — request moved to Awaiting HR Verification"); notify("Payment recorded"); };
  const addAudit = (requestId, action) => setAuditLog(a => [...a, { id: `a${a.length+1}`, requestId, action, at: new Date().toISOString() }]);

  const activeRequest = useMemo(() => {
    const r = requests.find(x => x.id === activeId);
    return r ? { ...r, __turnaround: settings.turnaround[r.priority] } : null;
  }, [requests, activeId, settings]);

  return (
    <div className="evp-app">
      <GlobalStyle />
      <Header role={role} setRole={setRole} screen={screen} setScreen={setScreen} />

      {role === "agency" && screen === "agency-list" && <AgencyList requests={requests} setScreen={setScreen} setActiveId={setActiveId} />}
      {role === "agency" && screen === "agency-form" && <AgencyForm settings={settings} setScreen={setScreen} addRequest={addRequest} />}
      {role === "agency" && screen === "agency-payment" && <AgencyPayment request={activeRequest} setScreen={setScreen} markPaid={markPaid} />}
      {role === "agency" && screen === "agency-success" && <AgencySuccess request={activeRequest} setScreen={setScreen} />}
      {role === "agency" && screen === "agency-detail" && <AgencyDetail request={activeRequest} setScreen={setScreen} />}
      {role === "agency" && screen === "agency-report" && <ReportView request={activeRequest} settings={settings} setScreen={setScreen} backScreen="agency-list" />}

      {role === "hr" && screen === "hr-dashboard" && <HrDashboard requests={requests} settings={settings} setScreen={setScreen} setActiveId={setActiveId} />}
      {role === "hr" && screen === "hr-detail" && <HrDetail request={activeRequest} settings={settings} setScreen={setScreen} updateRequest={updateRequest} addAudit={addAudit} auditLog={auditLog} />}
      {role === "hr" && screen === "hr-report" && <ReportView request={activeRequest} settings={settings} setScreen={setScreen} backScreen="hr-detail" />}

      {role === "admin" && screen === "admin" && <AdminSettings settings={settings} setSettings={setSettings} notify={notify} />}

      <Toast toast={toast} />
    </div>
  );
}
