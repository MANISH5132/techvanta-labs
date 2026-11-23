import Link from "next/link";

import { Container } from "@/components/ui/Container";
import { pdsBuyers, pdsGovernmentServices, pdsPlanFeatures, pdsPlanNotes, pdsPlans } from "@/data/pds-plans";
import {
  BUYER_CATEGORIES,
  PDS_STORE_URL,
  PLAN_CODES,
  formatRupees,
  formatValidTill,
  onePcTier,
  planPriceLine,
  storePlansHref,
  tierLabel,
  type BuyerCategory,
  type PlanPrice,
  type PlanPricing,
} from "@/lib/pds-pricing";

const categoryTitle: Record<BuyerCategory, string> = {
  individual: "Individual (a person buying in their own name)",
  institutional: "Institution (company, school, office, government body)",
};

function Money({ price }: { price: PlanPrice | null | undefined }) {
  if (!price) return <span className="text-slate-300">–</span>;
  return (
    <>
      <span className="font-semibold text-slate-950">{formatRupees(price.fromPaise)}</span>
      {price.listPaise ? (
        <span className="ml-1.5 text-xs text-slate-500">
          <span className="sr-only">Normal price </span>
          <s>{formatRupees(price.listPaise)}</s>
        </span>
      ) : null}
    </>
  );
}

function Tick({ on }: { on: boolean }) {
  return on ? (
    <>
      <svg viewBox="0 0 24 24" fill="none" className="mx-auto h-5 w-5 text-emerald-600" aria-hidden="true">
        <path d="m5 12.5 4.5 4.5L19 7.5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="sr-only">Included</span>
    </>
  ) : (
    <>
      <span aria-hidden="true" className="text-slate-300">
        –
      </span>
      <span className="sr-only">Not included</span>
    </>
  );
}

const linkButton =
  "inline-flex items-center justify-center rounded-full border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-700 no-underline transition-colors hover:bg-blue-50";

export function PlansSection({ productTitle, pricing }: { productTitle: string; pricing: PlanPricing | null }) {
  const offerEnds = pricing?.offer ? formatValidTill(pricing.offer.endsAt) : null;

  return (
    <section id="plans" className="anchor-target bg-white py-10 sm:py-12 lg:py-14">
      <Container>
        <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">Plans</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Pick the plan that fits</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-slate-600">
          {productTitle} comes in three plans: Basic, Standard and Pro. <strong className="font-semibold text-slate-950">1 screen is included with every
          licence, and you can add more screens any time.</strong> Licence keys you already have keep working as full licences. Plans apply to new keys, which
          need version 2.0.0.
        </p>

        {pricing?.offer ? (
          <p className="mt-4 inline-block rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-semibold text-emerald-800">
            {pricing.offer.name}
            {offerEnds ? ` · valid till ${offerEnds}` : null}
          </p>
        ) : null}

        <div className="mt-8 grid gap-4 sm:grid-cols-3">
          {pdsPlans.map((plan) => {
            const line = planPriceLine(pricing, plan.code);
            const price = onePcTier(pricing)?.plans[plan.code];
            return (
              <article key={plan.code} className="flex flex-col rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm">
                <h3 className="text-lg font-bold tracking-tight text-slate-950">{plan.name}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{plan.summary}</p>
                {line && price ? (
                  <p className="mt-4 text-base font-semibold text-slate-950">
                    {line}
                    {price.listPaise ? (
                      <span className="ml-2 text-sm font-normal text-slate-500">
                        <span className="sr-only">Normal price </span>
                        <s>{formatRupees(price.listPaise)}</s>
                      </span>
                    ) : null}
                  </p>
                ) : null}
                {line ? (
                  <a href={storePlansHref()} className={`mt-4 self-start ${linkButton}`}>
                    See {plan.name} on the store
                  </a>
                ) : null}
              </article>
            );
          })}
        </div>

        {pricing && pricing.tiers.length > 0 ? (
          <div className="mt-8">
            <h3 className="text-lg font-semibold text-slate-950">Price list</h3>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
              Price per PC, paid once, before 18% GST (SAC 997331 for licences and screens). The rate depends on who buys and on how many PCs are in the order. Every licence
              includes 1 screen; each additional screen is charged once per PC.
            </p>
            <div className="mt-4 grid gap-5 lg:grid-cols-2">
              {BUYER_CATEGORIES.map((category) => {
                const rows = pricing.tiers.filter((tier) => tier.category === category);
                if (rows.length === 0) return null;
                return (
                  <div key={category} className="rounded-[1.4rem] border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
                    <h4 id={`price-${category}`} className="pb-3 text-base font-bold tracking-tight text-slate-950">
                      {categoryTitle[category]}
                    </h4>

                    {/* Small screens: one stacked card per band, so nothing scrolls sideways. */}
                    <div className="space-y-3 sm:hidden">
                      {rows.map((tier) => (
                        <div key={`${tier.category}-${tier.minPcs}`} className="rounded-xl border border-slate-100 bg-slate-50 p-3">
                          <p className="text-sm font-semibold text-slate-950">{tierLabel(tier)}</p>
                          <dl className="mt-2 divide-y divide-slate-200 text-sm">
                            {pdsPlans.map((plan) => (
                              <div key={plan.code} className="flex items-baseline justify-between gap-3 py-1.5">
                                <dt className="text-slate-600">{plan.name}</dt>
                                <dd className="tabular-nums">
                                  <Money price={tier.plans[plan.code]} />
                                </dd>
                              </div>
                            ))}
                            <div className="flex items-baseline justify-between gap-3 py-1.5">
                              <dt className="text-slate-600">Each extra screen</dt>
                              <dd className="tabular-nums">
                                <Money price={tier.screen} />
                              </dd>
                            </div>
                          </dl>
                        </div>
                      ))}
                    </div>

                    <div className="hidden overflow-x-auto sm:block">
                      <table aria-labelledby={`price-${category}`} className="w-full border-collapse text-left text-sm">
                        <thead>
                          <tr className="border-b border-slate-300 text-xs uppercase tracking-wide text-slate-500">
                            <th scope="col" className="py-2 pr-2 font-semibold">
                              PCs in the order
                            </th>
                            {pdsPlans.map((plan) => (
                              <th key={plan.code} scope="col" className="px-1 py-2 text-right font-semibold">
                                {plan.name}
                              </th>
                            ))}
                            <th scope="col" className="py-2 pl-1 text-right font-semibold">
                              Extra screen
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {rows.map((tier) => (
                            <tr key={`${tier.category}-${tier.minPcs}`} className="border-b border-slate-100 last:border-b-0">
                              <th scope="row" className="py-2.5 pr-2 font-medium text-slate-700">
                                {tierLabel(tier)}
                              </th>
                              {PLAN_CODES.map((code) => (
                                <td key={code} className="px-1 py-2.5 text-right tabular-nums">
                                  <Money price={tier.plans[code]} />
                                </td>
                              ))}
                              <td className="py-2.5 pl-1 text-right tabular-nums">
                                <Money price={tier.screen} />
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                );
              })}
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600">
              All prices are per PC and before 18% GST (SAC 997331). Prices are read from the licence store, where you buy.{" "}
              <a href={PDS_STORE_URL} className="font-semibold text-blue-600 no-underline hover:text-blue-700">
                Open the licence store
              </a>
            </p>
          </div>
        ) : pricing ? (
          <p className="mt-4 text-sm leading-6 text-slate-600">Prices per PC and for additional screens are shown on the licence store.</p>
        ) : (
          <div className="mt-6">
            <a href={PDS_STORE_URL} className={linkButton}>
              See plans and prices on the licence store
            </a>
          </div>
        )}

        <div className="mt-10">
          <h3 className="text-lg font-semibold text-slate-950">What each plan includes</h3>
          <table className="mt-4 w-full table-fixed border-collapse text-left text-sm">
            <caption className="sr-only">Features included in Basic, Standard and Pro</caption>
            <thead>
              <tr className="border-b border-slate-300 text-slate-950">
                <th scope="col" className="py-2 pr-2 font-semibold">
                  Feature
                </th>
                {pdsPlans.map((plan) => (
                  <th key={plan.code} scope="col" className="w-[19%] px-0.5 py-2 text-center text-xs font-semibold sm:w-28 sm:text-sm">
                    {plan.name}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-slate-100">
                <th scope="row" className="py-2.5 pr-2 font-medium leading-5 text-slate-700">
                  Screens included
                </th>
                {pdsPlans.map((plan) => (
                  <td key={plan.code} className="px-0.5 py-2.5 text-center font-semibold text-slate-950">
                    1
                  </td>
                ))}
              </tr>
              <tr className="border-b border-slate-100">
                <th scope="row" className="py-2.5 pr-2 font-medium leading-5 text-slate-700">
                  Add more screens any time
                </th>
                {pdsPlans.map((plan) => (
                  <td key={plan.code} className="px-0.5 py-2.5 text-center">
                    <Tick on />
                  </td>
                ))}
              </tr>
              {pdsPlanFeatures.map((feature) => (
                <tr key={feature.name} className="border-b border-slate-100">
                  <th scope="row" className="py-2.5 pr-2 font-medium leading-5 text-slate-700">
                    {feature.name}
                  </th>
                  {PLAN_CODES.map((code) => (
                    <td key={code} className="px-0.5 py-2.5 text-center">
                      <Tick on={PLAN_CODES.indexOf(code) >= PLAN_CODES.indexOf(feature.from)} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            In the app, open the licence window to see your plan and how many screens you have used, and to upgrade.
          </p>
          <ul className="mt-3 space-y-2 text-sm leading-6 text-slate-600">
            {pdsPlanNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-2">
          <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-base font-bold tracking-tight text-slate-950 sm:text-lg">Who can buy</h3>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
              {pdsBuyers.map((buyer) => (
                <li key={buyer.title}>
                  <span className="font-semibold text-slate-950">{buyer.title}: </span>
                  {buyer.text}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              <span className="font-semibold text-slate-950">Hardware consultants and dealers: </span>
              apply for partner pricing on the{" "}
              <a href={PDS_STORE_URL} className="font-semibold text-blue-600 no-underline hover:text-blue-700">
                licence store
              </a>
              .
            </p>
          </div>

          <div className="rounded-[1.4rem] border border-slate-200 bg-slate-50 p-5">
            <h3 className="text-base font-bold tracking-tight text-slate-950 sm:text-lg">Services for government organisations</h3>
            <ul className="mt-3 space-y-3 text-sm leading-6 text-slate-600">
              {pdsGovernmentServices.map((service) => (
                <li key={service.title}>
                  <span className="font-semibold text-slate-950">{service.title}: </span>
                  {service.text}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-6 text-slate-600">
              These are added to a quotation by our team.{" "}
              <Link href="/contact" className="font-semibold text-blue-600 no-underline hover:text-blue-700">
                Contact us
              </Link>{" "}
              to ask for one.
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
