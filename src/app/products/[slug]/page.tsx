import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { DownloadPanel } from "@/components/products/DownloadPanel";
import { LicenseRequestForm } from "@/components/products/LicenseRequestForm";
import { PlansSection } from "@/components/products/PlansSection";
import { ReleaseNotes } from "@/components/products/ReleaseNotes";
import { ProductTour } from "@/components/products/ProductTour";
import { ScreenshotGallery } from "@/components/products/ScreenshotGallery";
import { Container } from "@/components/ui/Container";
import { getProductPage, productPages } from "@/data/product-pages";
import { site } from "@/data/site";
import { licenseMailtoHref } from "@/lib/license-mailto";
import { loadPlanPricing } from "@/lib/pds-pricing";
import { GUIDE_PATH, GUIDE_PDF_PATH } from "@/data/user-guide";
import { buildPageMetadata } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return productPages.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductPage(slug);
  if (!product) return {};

  return buildPageMetadata({
    // The root layout adds " | TechVanta Labs", so it is not added here.
    title: `${product.title} — ${product.tagline}`,
    description: `${product.description} Download the free trial and ${product.purchase ? "buy a licence on the licence store" : "request a licence"}.`,
    pathname: `/products/${product.slug}`,
    keywords: product.keywords,
  });
}

export default async function ProductDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = getProductPage(slug);
  if (!product) notFound();
  const hasPlans = product.slug === "personal-desktop-screen";
  const pricing = hasPlans ? await loadPlanPricing() : null;

  return (
    <div className="bg-white text-slate-950">
      <section className="relative overflow-hidden bg-white py-8 sm:py-10 lg:py-14">
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -left-20 top-8 h-64 w-64 rounded-full bg-blue-400/20 blur-3xl" />
          <div className="absolute right-0 top-16 h-72 w-72 rounded-full bg-cyan-300/15 blur-3xl" />
        </div>

        <Container className="relative">
          <Link href="/products" className="text-sm font-semibold text-blue-700 no-underline hover:text-blue-800">
            ← All products
          </Link>

          <div className="mt-6 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <div className="flex items-center gap-4">
                <span className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-inset ring-blue-100">
                  <Image src={product.logo} alt="" fill sizes="64px" className="object-cover" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">{product.tagline}</p>
                  <h1 className="mt-1 text-3xl font-semibold tracking-tight sm:text-4xl">{product.title}</h1>
                  {product.formerName ? <p className="mt-1 text-sm text-slate-500">Formerly {product.formerName}</p> : null}
                </div>
              </div>
              <p className="mt-6 max-w-2xl text-base leading-8 text-slate-600 sm:text-lg">{product.description}</p>
              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href="#licence"
                  className="inline-flex items-center justify-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800"
                >
                  Buy a Licence
                </a>
                {hasPlans ? (
                  <a
                    href="#plans"
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:text-blue-700"
                  >
                    See Plans
                  </a>
                ) : null}
                <a
                  href="#screenshots"
                  className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:border-blue-200 hover:text-blue-700"
                >
                  See Screenshots
                </a>
                {hasPlans ? (
                  <Link
                    href={GUIDE_PATH}
                    className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-2.5 text-sm font-semibold text-slate-700 no-underline transition-colors hover:border-blue-200 hover:text-blue-700"
                  >
                    User guide
                  </Link>
                ) : null}
              </div>
              <p className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/60 px-4 py-3 text-sm leading-6 text-slate-700">
                <span className="font-semibold text-slate-950">Free trial: </span>
                {product.trial}
              </p>
            </div>

            <div>
              <DownloadPanel
                title={product.title}
                version={product.version}
                downloads={product.downloads}
                supportedPlatforms={product.supportedPlatforms}
                requirements={product.requirements}
              />
              <p className="mt-3 px-1 text-xs leading-5 text-slate-500">{product.installNote}</p>
              {product.releases?.length ? (
                <a href="#whats-new" className="mt-2 inline-block px-1 text-sm font-semibold text-blue-700 no-underline hover:text-blue-800">
                  What&apos;s new in {product.version} →
                </a>
              ) : null}
              {hasPlans ? (
                <p className="mt-2 px-1 text-sm">
                  <Link href={GUIDE_PATH} className="font-semibold text-blue-700 no-underline hover:text-blue-800">
                    User guide: install and use, step by step →
                  </Link>
                  <span className="text-slate-400"> · </span>
                  <a href={GUIDE_PDF_PATH} download className="font-semibold text-blue-700 no-underline hover:text-blue-800">
                    PDF
                  </a>
                </p>
              ) : null}
              {hasPlans ? (
                <a href="#mac" className="mt-2 block px-1 text-sm font-semibold text-blue-700 no-underline hover:text-blue-800">
                  Using a Mac? →
                </a>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      {product.releases?.length ? (
        <section id="whats-new" className="anchor-target bg-white pb-10 sm:pb-12 lg:pb-14">
          <Container>
            <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">What&apos;s New</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Release notes</h2>
            {product.formerName ? (
              <p className="mt-2 text-sm text-slate-500">Earlier versions were released as {product.formerName}, and their notes keep that name.</p>
            ) : null}
            <div className="mt-8">
              <ReleaseNotes title={product.title} releases={product.releases} />
            </div>
          </Container>
        </section>
      ) : null}

      <section id="screenshots" className="anchor-target relative z-[45] bg-slate-50 py-10 sm:py-12 lg:py-14">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">{product.tour ? "Product tour" : "Screenshots"}</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            {product.tour ? `How ${product.title} works` : `See ${product.title} in action`}
          </h2>
          <div className="mt-8">
            {product.tour ? (
              <ProductTour appName={product.title} chapters={product.tour} />
            ) : (
              <ScreenshotGallery title={product.title} screenshots={product.screenshots} />
            )}
          </div>
        </Container>
      </section>

      <section className="bg-white py-10 sm:py-12 lg:py-14">
        <Container>
          <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">Features</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">What you get</h2>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <article
                key={feature.title}
                className="rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]"
              >
                <h3 className="text-base font-bold tracking-tight text-slate-950 sm:text-lg">{feature.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{feature.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {hasPlans ? <PlansSection productTitle={product.title} pricing={pricing} /> : null}

      <section id="licence" className="anchor-target bg-[linear-gradient(180deg,#eff6ff_0%,#ffffff_70%)] py-10 sm:py-12 lg:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">Licence</p>
              <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">Buy a licence for {product.title}</h2>
              {product.purchase ? (
                <p className="mt-4 text-base leading-8 text-slate-600">{product.purchase.summary}</p>
              ) : null}
              {product.purchase ? (
                <a
                  href={product.purchase.buyUrl}
                  className="mt-4 inline-flex items-center justify-center rounded-full bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-blue-700"
                >
                  Buy licence
                </a>
              ) : (
                <>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Fill in the form and our team will email you the price and your licence key. Each key is made for one
                PC, so add the machine code shown in the app&apos;s licence window if you have it.
              </p>
              <p className="mt-4 text-base leading-8 text-slate-600">
                Prefer e-mail? Write to{" "}
                <a href={licenseMailtoHref(product.title)} className="font-semibold text-blue-600 no-underline hover:text-blue-700">
                  {site.contactInfo.email}
                </a>{" "}
                or call{" "}
                <a href={`tel:${site.contactInfo.phones[0].replace(/[^+\d]/g, "")}`} className="font-semibold text-blue-600 no-underline hover:text-blue-700">
                  {site.contactInfo.phones[0]}
                </a>
                .
              </p>
                </>
              )}
            </div>
            <div className="rounded-[1.75rem] border border-slate-200 bg-white p-5 shadow-[0_14px_30px_rgba(15,23,42,0.06)] sm:p-6">
              {product.purchase ? (
                <div>
                  {product.purchase.tiers.length > 0 ? (
                  <>
                  <h3 className="text-lg font-semibold text-slate-950">Pricing per PC</h3>
                  <div className="mt-4 overflow-x-auto">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="border-b border-slate-200 text-slate-500">
                          <th className="py-2 pr-3 font-semibold">Pack</th>
                          <th className="py-2 pr-3 font-semibold">Per PC + 18% GST</th>
                          <th className="py-2 font-semibold">Per PC incl. GST</th>
                        </tr>
                      </thead>
                      <tbody>
                        {product.purchase.tiers.map((tier) => (
                          <tr key={tier.range} className="border-b border-slate-100">
                            <td className="py-2 pr-3 font-semibold text-slate-950">{tier.range}</td>
                            <td className="py-2 pr-3 text-slate-700">{tier.priceExcl}</td>
                            <td className="py-2 text-slate-700">{tier.priceIncl}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  </>
                  ) : (
                  <>
                  <h3 className="text-lg font-semibold text-slate-950">Plans and prices</h3>
                  <a
                    href={product.purchase.buyUrl}
                    className="mt-4 inline-flex items-center justify-center rounded-full border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-700 no-underline transition-colors hover:bg-blue-50"
                  >
                    See plans and prices on the licence store
                  </a>
                  </>
                  )}
                  <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
                    {product.purchase.notes.map((note) => (
                      <li key={note}>{note}</li>
                    ))}
                  </ul>
                  {hasPlans ? (
                    <p className="mt-4 text-sm leading-6 text-slate-600">
                      Questions about the key, the trial or support?{" "}
                      <Link href={`${GUIDE_PATH}#troubleshooting`} className="font-semibold text-blue-600 no-underline hover:text-blue-700">
                        Read the troubleshooting and FAQ chapter
                      </Link>
                      .
                    </p>
                  ) : null}
                </div>
              ) : (
                <LicenseRequestForm
                  products={productPages.map((item) => item.title)}
                  defaultProduct={product.title}
                />
              )}
            </div>
          </div>
        </Container>
      </section>
      {product.slug === "personal-desktop-screen" ? (
        <section id="mac" className="anchor-target bg-white pb-12 sm:pb-14 lg:pb-16">
          <Container>
            <div className="flex flex-col gap-5 rounded-[1.75rem] border border-slate-200 bg-slate-50 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold uppercase tracking-[0.24em] text-blue-700">Using a Mac?</p>
                <h2 className="mt-2 text-xl font-semibold tracking-tight text-slate-950 sm:text-2xl">We are considering a Mac version</h2>
                <p className="mt-2 text-sm leading-7 text-slate-600">
                  A separate Screen per project, with its own icons, wallpaper and apps, switched from the menu bar. Leave your
                  e-mail and we will write once when it is ready. No date or price is promised yet.
                </p>
              </div>
              <a
                href="https://multidesk.techvantalabs.com/mac?src=website"
                className="inline-flex shrink-0 items-center justify-center rounded-full bg-slate-950 px-5 py-2.5 text-sm font-semibold text-white no-underline transition-colors hover:bg-slate-800"
              >
                Notify me about the Mac version
              </a>
            </div>
          </Container>
        </section>
      ) : null}
    </div>
  );
}
