import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

import { ProductsSlider } from "@/components/products/ProductsSlider";
import { SpotlightAutoCarousel } from "@/components/products/SpotlightAutoCarousel";
import { Container } from "@/components/ui/Container";
import { TargetFlash } from "@/components/ui/HashFlash";
import { site } from "@/data/site";
import { buildPageMetadata } from "@/lib/seo";

function slugifyAnchor(value: string) {
  return value
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const productHoverImages: Record<string, string> = {
  "VoiceCraft AI":
    "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1400&q=80",
  MyMeet:
    "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1400&q=80",
  TicketDesk24:
    "https://images.unsplash.com/photo-1553877522-43269d4ea984?auto=format&fit=crop&w=1400&q=80",
  "Lekha ERP":
    "https://images.unsplash.com/photo-1576602976047-174e57a47881?auto=format&fit=crop&w=1400&q=80",
  "Personal Desktop Screen":
    "https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&w=1400&q=80",
};

// Internal links go to our own download pages; external ones open the product's website.
function productLinkProps(href: string) {
  return href.startsWith("/") ? {} : { target: "_blank", rel: "noreferrer noopener" };
}

function productLinkLabel(href: string) {
  return href.startsWith("/") ? "Download & Licence" : "Visit Website";
}

function getProductHoverImage(title: string) {
  return productHoverImages[title] ?? productHoverImages.MyMeet;
}

const productLogoByTitle: Record<string, string> = {
  "VoiceCraft AI": "/products/voicecraftlogo.png",
  MyMeet: "/products/mymeetlogo.png",
  TicketDesk24: "/products/ticketdesk24.png",
  "Lekha ERP": "/products/lekhalogo.png",
  "Personal Desktop Screen": "/products/multidesktoplogo.png",
};

function ProductIcon({ kind }: { kind: string }) {
  const common = "h-6 w-6 transition-all duration-300";

  switch (kind) {
    case "Voice":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="9.25" y="3" width="5.5" height="10" rx="2.75" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M5.5 11a6.5 6.5 0 0 0 13 0"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path d="M12 17.5V21" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path
            d="M3 8.5v3M21 8.5v3"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Video":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="4.5" y="7" width="11" height="10" rx="2.2" stroke="currentColor" strokeWidth="1.8" />
          <path
            d="M15.5 10l4-2v8l-4-2v-4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "Helpdesk":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M6.5 13.5v-2.2a5.5 5.5 0 0 1 11 0v2.2"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M6.5 13.5a2 2 0 0 0-2 2v.3a2 2 0 0 0 2 2h1v-6.3h-1Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M17.5 13.5h-1V20h1a2 2 0 0 0 2-2v-.5a2 2 0 0 0-2-2Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M10 20h3.8a2.2 2.2 0 0 0 2.2-2.2V16"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "Medicine":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M8 4h8v16H8z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M10 8h4M10 12h4M10 16h4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M12 6v10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Finance":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M5 19V5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M5 19h14" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M8 15l3-4 3 2 4-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Government":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M4 19h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M6 10h12L12 5 6 10Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M8 10v6M12 10v6M16 10v6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Jewellery":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path
            d="M12 4 4.5 10.5 12 20l7.5-9.5L12 4Z"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M8 10.5 12 20l4-9.5"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M4.5 10.5h15"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}

function ProductCardIcon({
  title,
  kind,
}: {
  title: string;
  kind: string;
}) {
  const logoSrc = productLogoByTitle[title];
  if (logoSrc) {
    return (
      <Image
        src={logoSrc}
        alt=""
        aria-hidden="true"
        fill
        sizes="48px"
        className="object-cover"
      />
    );
  }

  return <ProductIcon kind={kind} />;
}

function getProductIconWrapperClassName(title: string) {
  const base =
    "mobile-card-icon inline-flex self-start rounded-2xl bg-white text-blue-700 shadow-sm ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:bg-white/10 group-hover:text-white group-hover:ring-white/15 group-hover:shadow-[0_0_0_6px_rgba(255,255,255,0.10)]";

  if (productLogoByTitle[title]) {
    return `${base} relative h-12 w-12 overflow-hidden p-0`;
  }

  return `${base} p-3`;
}

function CommitmentIcon({ kind }: { kind: string }) {
  const common = "h-5 w-5 transition-all duration-300";

  switch (kind) {
    case "Support":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3a8.5 8.5 0 0 0-8.5 8.5v3A2.5 2.5 0 0 0 6 17h1v-5H5.7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M12 3a8.5 8.5 0 0 1 8.5 8.5v3A2.5 2.5 0 0 1 18 17h-1v-5h1.3" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );
    case "Briefcase":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <rect x="4" y="7" width="16" height="11" rx="2" stroke="currentColor" strokeWidth="1.8" />
          <path d="M9 7V5.8A1.8 1.8 0 0 1 10.8 4h2.4A1.8 1.8 0 0 1 15 5.8V7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M4 12h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Message":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M6 6h12v8H8.5L6 17V6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
          <path d="M9 10h6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      );
    case "Shield":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <path d="M12 3l7 4v5c0 4.8-3.2 8.2-7 9.7-3.8-1.5-7-4.9-7-9.7V7l7-4Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" className={common} aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
  }
}

function SpotlightCard({
  product,
}: {
  product: (typeof site.productsPage.items)[number];
}) {
  const hasHref = "href" in product && typeof product.href === "string";

  return (
    <article
      className="group relative flex h-[min(560px,calc(100dvh-220px))] w-[82vw] max-w-[330px] shrink-0 snap-center flex-col justify-between overflow-hidden rounded-[1.6rem] border border-blue-100 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_22px_50px_rgba(37,99,235,0.14)] md:hidden"
    >
      <div
        className="hover-image-overlay pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-300"
        style={{ backgroundImage: `url(${getProductHoverImage(product.title)})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/55 to-slate-950/75" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.08),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.20),transparent_55%)]" />
      </div>

      <div
        className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(96,165,250,0.14),transparent_38%),linear-gradient(180deg,rgba(255,255,255,0.32),rgba(255,255,255,0))]"
      />

      <div className="relative z-10 flex h-full flex-col">
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <div className={getProductIconWrapperClassName(product.title)}>
              <ProductCardIcon title={product.title} kind={product.icon} />
            </div>
            <h3 className="card-title min-w-0 flex-1 truncate text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
              {product.title}
            </h3>
          </div>
          <p className="mt-3 line-clamp-3 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
            {product.description}
          </p>
          <p className="mt-4 line-clamp-3 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
            {product.summary}
          </p>
          <ul className="mt-5 space-y-3">
            {product.features.slice(0, 3).map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-3 text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
              >
                <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600 transition-all duration-300 group-hover:bg-white" />
                <span className="line-clamp-1">{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {hasHref ? (
          <Link
            href={product.href}
            {...productLinkProps(product.href)}
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
          >
            {productLinkLabel(product.href)} <span aria-hidden="true">→</span>
          </Link>
        ) : (
          <span
            aria-hidden="true"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 opacity-0"
          >
            Visit Website <span aria-hidden="true">→</span>
          </span>
        )}
      </div>
    </article>
  );
}

export function generateMetadata(): Metadata {
  return buildPageMetadata({
    title: "Products | TechVanta Labs",
    description: "Product spotlight for VoiceCraft AI, MyMeet, TicketDesk24, Lekha ERP for pharmacy stores, and Personal Desktop Screen (formerly Multi-Desktop Manager) by TechVanta Labs.",
    pathname: "/products",
    keywords: ["TechVanta Labs products", "SaaS products", "VoiceCraft AI", "AI voice agent", "helpdesk", "video meetings", "Lekha ERP", "pharmacy software", "pharmacy billing", "GST billing", "Personal Desktop Screen"],
  });
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams?: Promise<{ highlight?: string }>;
  }) {
    const resolvedSearchParams = await searchParams;
    const products = site.productsPage.items;
    const productCount = Number(products.length);
    const spotlightGridCols = productCount === 4 ? "xl:grid-cols-2" : productCount > 2 ? "xl:grid-cols-3" : "xl:grid-cols-2";

    return (
      <div className="bg-white text-slate-950">
        <TargetFlash targetId={resolvedSearchParams?.highlight} scroll />
        <ProductsSlider />

      <section className="bg-white pt-0 pb-6 sm:pt-6 sm:pb-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-blue-700">
              {site.productsPage.eyebrow}
            </p>
            <h2 className="mt-4 text-2xl font-semibold tracking-tight text-balance sm:text-3xl">
              {site.productsPage.title}
            </h2>
            {site.productsPage.description.split("\n").filter(Boolean).map((paragraph) => (
              <p key={paragraph} className="mt-4 text-base leading-8 text-justify text-slate-600">
                {paragraph}
              </p>
            ))}
          </div>
          {site.productsPage.intro ? (
            <p className="mt-5 max-w-4xl text-base leading-8 text-slate-600">
              {site.productsPage.intro}
            </p>
          ) : null}

          <div className="mt-8 md:hidden">
            <SpotlightAutoCarousel>
              {site.productsPage.items.map((product) => (
                <div key={product.title} id={slugifyAnchor(product.title)} className="anchor-target">
                  <SpotlightCard product={product} />
                </div>
              ))}
            </SpotlightAutoCarousel>

            <div className="mt-4 flex items-center justify-between px-1">
              <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
                Swipe to browse
              </p>
              <div className="flex gap-1.5">
                {site.productsPage.items.map((product) => (
                  <span key={product.title} className="h-1.5 w-6 rounded-full bg-slate-200" />
                ))}
              </div>
            </div>
          </div>

          <div className={`mt-8 hidden gap-5 md:grid md:auto-rows-fr md:grid-cols-2 ${spotlightGridCols}`}>
            {products.map((product, index) => {
              const shouldCenterLastRowInThreeCols = productCount > 2;
              const remainder = productCount % 3;
              const isSecondLast = index === productCount - 2;
              const isLast = index === productCount - 1;

              const Card = ({ item }: { item: (typeof products)[number] }) => (
                <div
                  key={item.title}
                  id={slugifyAnchor(item.title)}
                  className="anchor-target h-full w-full max-w-[44rem] flex-1 basis-0"
                >
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[1.6rem] border border-blue-100 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_22px_50px_rgba(37,99,235,0.14)]">
                  <div
                    className="hover-image-overlay pointer-events-none absolute inset-0 bg-cover bg-center transition-opacity duration-300"
                    style={{ backgroundImage: `url(${getProductHoverImage(item.title)})` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/55 to-slate-950/75" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_16%,rgba(0,0,0,0.08),transparent_55%),radial-gradient(circle_at_80%_75%,rgba(0,0,0,0.20),transparent_55%)]" />
                  </div>

                  <div className="relative z-10 flex items-center gap-3">
                    <div className={getProductIconWrapperClassName(item.title)}>
                      <ProductCardIcon title={item.title} kind={item.icon} />
                    </div>
                    <h3 className="card-title min-w-0 flex-1 truncate text-slate-950 transition-colors duration-300 group-hover:text-white group-hover:drop-shadow-[0_2px_12px_rgba(0,0,0,0.55)]">
                      {item.title}
                    </h3>
                  </div>
                  <p className="relative mt-3 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">{item.description}</p>
                  <p className="relative mt-4 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">{item.summary}</p>
                  {item.spotlight ? (
                    <p className="relative mt-4 text-sm leading-7 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">{item.spotlight}</p>
                  ) : null}
                  <ul className="relative z-10 mt-5 space-y-3">
                    {item.features.slice(0, 3).map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm leading-6 text-slate-600 transition-colors duration-300 group-hover:text-slate-100 group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]">
                        <span className="mt-2 h-2 w-2 shrink-0 rounded-full bg-blue-600 transition-all duration-300 group-hover:bg-white" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {"href" in item && typeof item.href === "string" ? (
                    <Link
                      href={item.href}
                      {...productLinkProps(item.href)}
                      className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-semibold text-blue-700 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-white group-hover:drop-shadow-[0_2px_10px_rgba(0,0,0,0.55)]"
                    >
                      {productLinkLabel(item.href)} <span aria-hidden="true">→</span>
                    </Link>
                  ) : null}
                </article>
                </div>
              );

              if (shouldCenterLastRowInThreeCols && remainder === 2 && isSecondLast) {
                const next = products[index + 1];
                if (!next) return <Card key={product.title} item={product} />;
                return (
                  <div key={`${product.title}-pair`} className="md:col-span-2 xl:col-span-3">
                    <div className="mx-auto grid w-full max-w-[88rem] grid-cols-2 gap-5">
                      <Card item={product} />
                      <Card item={next} />
                    </div>
                  </div>
                );
              }

              if (shouldCenterLastRowInThreeCols && remainder === 2 && isLast) {
                return null;
              }

              if (shouldCenterLastRowInThreeCols && remainder === 1 && isLast) {
                return (
                  <div key={`${product.title}-single`} className="md:col-span-2 xl:col-span-3">
                    <div className="flex justify-center">
                      <Card item={product} />
                    </div>
                  </div>
                );
              }

              return <Card key={product.title} item={product} />;
            })}
          </div>
        </Container>
      </section>

      <section className="bg-white py-6 sm:py-8 lg:py-9 xl:py-12">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-blue-600">
              Client Commitment
            </p>
            <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl">
              Your Success, Our Commitment
            </h2>
            <p className="mt-4 text-base leading-8 text-slate-600">
              At TechVanta Labs, we believe in building long-term partnerships through reliable technology, transparent communication, responsive support, and business-focused digital solutions that create measurable impact and lasting value.
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {site.productsPage.commitments.map((item) => (
              <article
                key={item.title}
                className="group rounded-[1.4rem] border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-200 hover:shadow-[0_16px_34px_rgba(37,99,235,0.08)]"
              >
                <div className="flex items-center gap-3">
                  <div className="mobile-card-icon inline-flex shrink-0 self-start rounded-2xl bg-white p-3 text-blue-700 ring-1 ring-inset ring-blue-100 transition-all duration-300 group-hover:bg-blue-600 group-hover:text-white group-hover:ring-blue-600 group-hover:shadow-[0_0_0_6px_rgba(59,130,246,0.12)]">
                    <CommitmentIcon kind={item.icon} />
                  </div>
                  <h3 className="min-w-0 flex-1 whitespace-nowrap text-base font-bold tracking-tight text-slate-950 sm:text-lg">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
