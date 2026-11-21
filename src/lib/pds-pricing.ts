// Prices for Personal Desktop Screen plans. The website never stores a price: it reads the public PriceBook of the licence
// store at request time and shows what it finds. Anything unexpected (404, "plans_disabled", bad JSON, plans off, timeout)
// returns null, and the page then shows the plans without numbers and a button to the store.

export const PDS_STORE_URL = "https://multidesk.techvantalabs.com/shop";
export const PDS_PRICING_URL_DEFAULT = "https://multidesk.techvantalabs.com/api/public/pricing";
/** Seconds the page (and the fetched price list) is cached before it is read again. */
export const PDS_PRICING_REVALIDATE_SECONDS = 600;

export const PLAN_CODES = ["basic", "standard", "pro"] as const;
export type PlanCode = (typeof PLAN_CODES)[number];

export type PlanPrice = {
  /** Lowest price per PC over every tier, before GST. Paise (1/100 rupee). Already reduced when an offer is live. */
  fromPaise: number;
  /** The normal price of that same cell when an offer reduced it, else null. */
  listPaise: number | null;
};

export type PricingOffer = {
  name: string;
  /** ISO date-time the offer ends, or null when it has no end date. */
  endsAt: string | null;
};

export type PlanPricing = {
  plans: Partial<Record<PlanCode, PlanPrice>>;
  /** Lowest price of one additional screen over every tier, before GST. Paise. */
  screenFromPaise: number | null;
  offer: PricingOffer | null;
};

type Obj = Record<string, unknown>;

function isObj(value: unknown): value is Obj {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function positiveInt(value: unknown): number | null {
  return typeof value === "number" && Number.isFinite(value) && value > 0 ? Math.round(value) : null;
}

function isoOrNull(value: unknown): string | null {
  if (typeof value !== "string" || !value) return null;
  return Number.isNaN(Date.parse(value)) ? null : value;
}

/** Price to show for one amount: the offer price when it is a real reduction, else the normal price. */
function effective(normal: unknown, discounted: unknown): { price: number; list: number | null } | null {
  const base = positiveInt(normal);
  if (base === null) return null;
  const off = positiveInt(discounted);
  return off !== null && off < base ? { price: off, list: base } : { price: base, list: null };
}

/**
 * Reads the JSON of GET /api/public/pricing. Returns null unless plans are on sale and at least one plan has a price.
 * Shape (camelCase): { plans:[{id,code,...}], tiers:[{ screenPaise, screenDiscountedPaise, cells:[{ planId, licencePaise,
 * discountedPaise, offerName, offerEndsAt }] }], settings:{ plansEnabled } }.
 */
export function parsePriceBook(input: unknown): PlanPricing | null {
  if (!isObj(input) || "error" in input) return null;
  if (!isObj(input.settings) || input.settings.plansEnabled !== true) return null;
  if (!Array.isArray(input.plans) || !Array.isArray(input.tiers)) return null;

  const codeById = new Map<number, PlanCode>();
  for (const plan of input.plans) {
    if (!isObj(plan) || typeof plan.id !== "number" || typeof plan.code !== "string") continue;
    const code = plan.code.trim().toLowerCase();
    if ((PLAN_CODES as readonly string[]).includes(code)) codeById.set(plan.id, code as PlanCode);
  }

  const plans: Partial<Record<PlanCode, PlanPrice & { offer: PricingOffer | null }>> = {};
  let screenFrom: number | null = null;

  for (const tier of input.tiers) {
    if (!isObj(tier)) continue;

    const screen = effective(tier.screenPaise, tier.screenDiscountedPaise);
    if (screen && (screenFrom === null || screen.price < screenFrom)) screenFrom = screen.price;

    if (!Array.isArray(tier.cells)) continue;
    for (const cell of tier.cells) {
      if (!isObj(cell) || typeof cell.planId !== "number") continue;
      const code = codeById.get(cell.planId);
      const value = effective(cell.licencePaise, cell.discountedPaise);
      if (!code || !value) continue;
      const current = plans[code];
      if (current && current.fromPaise <= value.price) continue;
      const name = typeof cell.offerName === "string" ? cell.offerName.trim().slice(0, 80) : "";
      plans[code] = {
        fromPaise: value.price,
        listPaise: value.list,
        offer: value.list !== null && name ? { name, endsAt: isoOrNull(cell.offerEndsAt) } : null,
      };
    }
  }

  const found = PLAN_CODES.filter((code) => plans[code]);
  if (found.length === 0) return null;

  const result: PlanPricing = { plans: {}, screenFromPaise: screenFrom, offer: null };
  for (const code of found) {
    const { offer, ...price } = plans[code]!;
    result.plans[code] = price;
    if (!result.offer && offer) result.offer = offer;
  }
  return result;
}

/** Rupee text such as "₹" + digits, with Indian grouping; paise shown only when not a whole rupee. Input in paise. */
export function formatRupees(paise: number): string {
  const rupees = paise / 100;
  const whole = Number.isInteger(rupees);
  return `₹${rupees.toLocaleString("en-IN", { minimumFractionDigits: whole ? 0 : 2, maximumFractionDigits: 2 })}`;
}

/** "from ₹X per PC + GST" for one plan, or null when it has no price. */
export function planPriceLine(pricing: PlanPricing | null, code: PlanCode): string | null {
  const price = pricing?.plans[code];
  return price ? `from ${formatRupees(price.fromPaise)} per PC + GST` : null;
}

/** "30 Nov 2026" in Indian time, or null when the date is missing or not a date. */
export function formatValidTill(iso: string | null): string | null {
  if (!iso || Number.isNaN(Date.parse(iso))) return null;
  return new Intl.DateTimeFormat("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: "Asia/Kolkata" }).format(new Date(iso));
}

/** The link to the store for one plan. */
export function storePlanHref(code: PlanCode): string {
  return `${PDS_STORE_URL}?plan=${code}`;
}

/** Server only. Reads the price list (cached for 10 minutes). Never throws; null means "show no numbers". */
export async function loadPlanPricing(): Promise<PlanPricing | null> {
  const url = process.env.PDS_PRICING_URL?.trim() || PDS_PRICING_URL_DEFAULT;
  try {
    const res = await fetch(url, {
      headers: { accept: "application/json" },
      next: { revalidate: PDS_PRICING_REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) return null;
    return parsePriceBook(await res.json());
  } catch {
    return null;
  }
}
