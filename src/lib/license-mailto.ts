import { site } from "@/data/site";

// Pre-filled e-mail for buyers who would rather write than use the licence form.
export function licenseMailtoHref(product: string) {
  const subject = `Licence request: ${product}`;
  const body = [
    `Hello TechVanta Labs,`,
    ``,
    `I would like to buy a licence for ${product}.`,
    ``,
    `Name:`,
    `Business / store name:`,
    `Mobile number:`,
    `City / State:`,
    `Number of PCs:`,
    `Machine code (from the app's licence window):`,
  ].join("\n");
  return `mailto:${site.contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
