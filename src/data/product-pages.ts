// Downloadable desktop products. Installers are not in the repo: they live on the server in
// /var/www/techvantalabs-downloads and nginx serves that folder at /downloads/.

export type DownloadPlatform = "windows-x64" | "windows-x86" | "macos-arm64";

export type ProductDownload = {
  platform: DownloadPlatform;
  label: string;
  detail: string;
  href: string;
  size: string;
};

export type ProductScreenshot = {
  src: string;
  width: number;
  height: number;
  caption: string;
};

export type ProductPage = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  logo: string;
  version: string;
  requirements: string;
  supportedPlatforms: DownloadPlatform[];
  downloads: ProductDownload[];
  trial: string;
  installNote: string;
  screenshots: ProductScreenshot[];
  features: { title: string; description: string }[];
  keywords: string[];
};

export const productPages: ProductPage[] = [
  {
    slug: "lekha-erp",
    title: "Lekha ERP",
    tagline: "Pharmacy ERP for medical stores",
    description:
      "Offline-first billing, stock, and accounting software built only for pharmacy and medical stores. Bill at the counter, track every batch and expiry date, and keep GST accounts ready, without needing the internet.",
    logo: "/products/lekhalogo.png",
    version: "0.1.57",
    requirements: "Windows 10/11 (64-bit) or macOS on Apple Silicon (M1 and later)",
    supportedPlatforms: ["windows-x64", "macos-arm64"],
    downloads: [
      {
        platform: "macos-arm64",
        label: "Download for macOS",
        detail: "Apple Silicon (M1, M2, M3, M4) · .dmg",
        href: "/downloads/lekha-erp/Lekha-ERP-0.1.57-macOS-AppleSilicon.dmg",
        size: "13.5 MB",
      },
    ],
    trial: "30-day free trial on first install. Buy a licence to keep using it after the trial.",
    installNote:
      "On macOS, open the .dmg and run the one-click installer inside it. If macOS warns about the app, right-click it and choose Open.",
    screenshots: [
      {
        src: "/products/lekha-erp.png",
        width: 1354,
        height: 702,
        caption: "Dashboard — today's sales, dues, and alerts",
      },
      {
        src: "/products/screens/lekha-erp/sign-in.jpg",
        width: 1600,
        height: 926,
        caption: "Sign-in screen",
      },
    ],
    features: [
      {
        title: "Counter billing",
        description:
          "Fast GST billing with a FEFO batch picker, barcode scanner support, multi-mode payments, and thermal or A4 printing.",
      },
      {
        title: "Batch & expiry tracking",
        description:
          "Every purchase is stored batch-wise with expiry dates. Near-expiry filters and low-stock alerts keep the shelves in order.",
      },
      {
        title: "Schedule H / H1 compliance",
        description:
          "Prescription details are captured on billing and kept in a Schedule H/H1 register, with drug licence expiry reminders.",
      },
      {
        title: "Purchases & returns",
        description:
          "GRN entry with batch details, sales returns to the same batch, and customer and supplier ledgers.",
      },
      {
        title: "GST reports & accounting",
        description:
          "Sales register, GSTR-1 and GSTR-3B preview, e-invoice support, and double-entry accounting.",
      },
      {
        title: "Works offline",
        description:
          "Data stays on your computer in a local database, with one-click backup and restore. No internet needed at the counter.",
      },
    ],
    keywords: ["Lekha ERP", "pharmacy software", "medical store software", "pharmacy billing software", "GST billing", "batch and expiry tracking"],
  },
  {
    slug: "multi-desktop-manager",
    title: "Multi Desktop Manager",
    tagline: "Several desktops on one Windows PC",
    description:
      "Keep a separate desktop for every client, project, or person. Each desktop is a folder you choose, with its own wallpaper and icon layout, and you switch between them in a second.",
    logo: "/products/multidesktoplogo.png",
    version: "1.8.0",
    requirements: "Windows 10 or Windows 11 · no admin rights needed",
    supportedPlatforms: ["windows-x64", "windows-x86"],
    downloads: [
      {
        platform: "windows-x64",
        label: "Download for Windows",
        detail: "64-bit installer · .exe",
        href: "/downloads/multi-desktop-manager/MultiDesktopSetup-1.8.0-x64.exe",
        size: "52.7 MB",
      },
      {
        platform: "windows-x86",
        label: "Download for Windows (32-bit)",
        detail: "32-bit installer · .exe",
        href: "/downloads/multi-desktop-manager/MultiDesktopSetup-1.8.0-x86.exe",
        size: "48.1 MB",
      },
    ],
    trial: "7-day free trial per PC. Send us the machine code from the licence window to buy a licence key.",
    installNote:
      "If Windows SmartScreen shows a warning, click More info, then Run anyway. The app never moves, copies, or deletes your files.",
    screenshots: [
      {
        src: "/products/screens/multi-desktop-manager/switcher.png",
        width: 1600,
        height: 900,
        caption: "Desktop switcher",
      },
      {
        src: "/products/screens/multi-desktop-manager/editor-tab1.png",
        width: 1060,
        height: 584,
        caption: "Add a desktop with any folder",
      },
      {
        src: "/products/screens/multi-desktop-manager/editor-tab2.png",
        width: 1060,
        height: 584,
        caption: "Own wallpaper for every desktop",
      },
      {
        src: "/products/screens/multi-desktop-manager/chat.png",
        width: 840,
        height: 560,
        caption: "IP Chat on your office network",
      },
      {
        src: "/products/screens/multi-desktop-manager/send-to-pc.png",
        width: 580,
        height: 329,
        caption: "Send files to another PC",
      },
      {
        src: "/products/screens/multi-desktop-manager/incoming-files.png",
        width: 620,
        height: 570,
        caption: "Receive files with a confirmation code",
      },
      {
        src: "/products/screens/multi-desktop-manager/settings.png",
        width: 920,
        height: 640,
        caption: "Settings",
      },
    ],
    features: [
      {
        title: "Separate desktops",
        description:
          "Each desktop is a folder on any drive. Explorer still works as usual: right-click, new folder, drag and drop.",
      },
      {
        title: "Own look per desktop",
        description:
          "Wallpaper, slideshow, light or dark mode, desktop icons, and screen saver are saved for each desktop.",
      },
      {
        title: "Quick switching",
        description:
          "Switch with Ctrl+Alt+D, the tray menu, or Win+Alt+arrow keys. Icon layout is restored every time.",
      },
      {
        title: "Send to a PC & IP Chat",
        description:
          "Chat and send files or folders to other PCs on the same Wi-Fi or LAN, encrypted, with a 6-digit confirmation code.",
      },
      {
        title: "E-mail a desktop as ZIP",
        description:
          "Pick files and folders from a desktop and attach them as one ZIP to a new e-mail with Ctrl+Alt+M.",
      },
      {
        title: "Private per Windows user",
        description:
          "Each Windows user gets their own desktops, and desktop folders can be locked so other users cannot open them.",
      },
    ],
    keywords: ["Multi Desktop Manager", "multiple desktops Windows", "virtual desktop folders", "desktop switcher", "IP chat", "TechVanta Labs"],
  },
];

export function getProductPage(slug: string) {
  return productPages.find((product) => product.slug === slug);
}
