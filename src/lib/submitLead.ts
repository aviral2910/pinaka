import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";
import app from "@/lib/firebase";
import { siteConfig } from "@/lib/siteConfig";

export type PinakaFormSource =
  | "Contact Consultation"
  | "Application Popup"
  | "Scheme Callback";

export interface PinakaLeadInput {
  formSource: PinakaFormSource;
  fullName: string;
  mobile: string;
  email?: string;
  businessName?: string;
  businessType?: string;
  location?: string;
  serviceRequired?: string;
  fundingRequirement?: string;
  requiredAmount?: string;
  message?: string;
  sourcePage?: string;
  website?: string; // Honeypot
}

export interface PinakaLeadResult {
  ok: boolean;
  leadId: string | null;
  firestoreSaved: boolean;
  notified: boolean;
}

const trimMax = (val: string | undefined, max: number): string =>
  (val || "").trim().slice(0, max);

/**
 * Saves the lead to Pinaka's own Cloud Firestore (`leads` collection) and
 * notifies `info@pinakaadvisory.com` (SMTP) + `+91 8796670959` (Meta WhatsApp)
 * via the shared backend endpoint.
 */
export async function submitPinakaLead(
  input: PinakaLeadInput
): Promise<PinakaLeadResult> {
  // Honeypot spam trap — pretend success silently
  if ((input.website || "").trim() !== "") {
    return { ok: true, leadId: null, firestoreSaved: false, notified: false };
  }

  const cleanFullName = trimMax(input.fullName, 150) || trimMax(input.businessName, 150) || "Website Visitor";
  const cleanMobile = trimMax(input.mobile, 25);
  const cleanEmail = trimMax(input.email, 150).toLowerCase();
  const cleanBusinessName = trimMax(input.businessName, 200);
  const cleanBusinessType = trimMax(input.businessType, 120);
  const cleanLocation = trimMax(input.location, 120);
  const cleanService = trimMax(input.serviceRequired, 150);
  const cleanFunding = trimMax(input.fundingRequirement, 150);
  const cleanAmount = trimMax(input.requiredAmount, 100);
  const cleanMessage = trimMax(input.message, 3000);
  const cleanPage =
    trimMax(input.sourcePage, 200) ||
    (typeof window !== "undefined" ? window.location.pathname.slice(0, 200) : "/");

  let leadId: string | null = null;
  let firestoreSaved = false;

  // 1. Save lead to Pinaka's own Cloud Firestore (`pinaka-7ceb0` -> `leads`)
  try {
    const db = getFirestore(app);
    const docRef = await Promise.race([
      addDoc(collection(db, "leads"), {
        formSource: input.formSource,
        fullName: cleanFullName,
        mobile: cleanMobile,
        email: cleanEmail,
        businessName: cleanBusinessName,
        businessType: cleanBusinessType,
        location: cleanLocation,
        serviceRequired: cleanService,
        fundingRequirement: cleanFunding,
        requiredAmount: cleanAmount,
        message: cleanMessage,
        sourcePage: cleanPage,
        status: "new",
        createdAt: serverTimestamp(),
      }),
      new Promise<never>((_, reject) =>
        setTimeout(() => reject(new Error("Firestore write timed out")), 8000)
      ),
    ]);
    leadId = docRef.id;
    firestoreSaved = true;
  } catch (err) {
    console.error("[Pinaka Lead] Firestore save failed:", err);
  }

  // 2. Notify info@pinakaadvisory.com (email) + +91 8796670959 (Meta WhatsApp)
  let notified = false;
  const payload = {
    formSource: input.formSource,
    fullName: cleanFullName,
    mobile: cleanMobile,
    email: cleanEmail,
    businessName: cleanBusinessName,
    businessType: cleanBusinessType,
    location: cleanLocation,
    serviceRequired: cleanService,
    fundingRequirement: cleanFunding,
    requiredAmount: cleanAmount,
    message: cleanMessage,
    sourcePage: cleanPage,
    leadId: leadId || "",
    website: "",
  };

  try {
    const notifyPromise = fetch(siteConfig.leadNotifyEndpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      keepalive: true,
      body: JSON.stringify(payload),
    }).then((res) => res.ok);

    // Wait up to 15s (handles Render warm/cold start); if Firestore already saved,
    // the keepalive request continues in background even if the UI moves on.
    notified = await Promise.race([
      notifyPromise,
      new Promise<boolean>((resolve) => setTimeout(() => resolve(false), 15000)),
    ]);
  } catch (err) {
    console.error("[Pinaka Lead] Notification API failed:", err);
  }

  const ok = firestoreSaved || notified;
  if (!ok) {
    throw new Error("Could not submit lead right now.");
  }

  return { ok, leadId, firestoreSaved, notified };
}
