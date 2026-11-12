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

export type ProductRelease = {
  version: string;
  date?: string;
  notes: string[];
};

export type ProductPurchase = {
  buyUrl: string;
  summary: string;
  tiers: { range: string; priceExcl: string; priceIncl: string }[];
  notes: string[];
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
  purchase?: ProductPurchase;
  installNote: string;
  screenshots: ProductScreenshot[];
  features: { title: string; description: string }[];
  keywords: string[];
  // Newest first. The first entry is the version offered for download.
  releases?: ProductRelease[];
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
    version: "1.14.1",
    requirements: "Windows 10 or Windows 11 · no admin rights needed",
    supportedPlatforms: ["windows-x64", "windows-x86"],
    downloads: [
      {
        platform: "windows-x64",
        label: "Download for Windows",
        detail: "64-bit installer · .exe",
        href: "/downloads/multi-desktop-manager/MultiDesktopSetup-1.14.1-x64.exe",
        size: "52.8 MB",
      },
      {
        platform: "windows-x86",
        label: "Download for Windows (32-bit)",
        detail: "32-bit installer · .exe",
        href: "/downloads/multi-desktop-manager/MultiDesktopSetup-1.14.1-x86.exe",
        size: "48.2 MB",
      },
    ],
    trial: "7-day free trial per PC. When it ends, buy a licence online and enter the key in the licence window.",
    purchase: {
      buyUrl: "https://multidesk.techvantalabs.com/shop",
      summary: "Price is per PC. One-time payment, lifetime licence for that PC: it lasts for the life of that PC and this product.",
      // Packs and prices live only on the licence store, so this page can never show an outdated price.
      tiers: [],
      notes: [
        "Packs for 1, 10, 50 and 100 PCs, current prices and any running launch offer are shown on the licence store. Prices are plus 18% GST, and a GST invoice is e-mailed after payment.",
        "A licence belongs to the PC's hardware. A Windows reinstall on the same PC keeps the same key. A new PC or a replaced motherboard needs a new licence. Licences are non-refundable and non-transferable.",
        "Sold by TechVanta Labs Pvt Ltd, GSTIN 23AAMCT5122H1ZG, 118, Sunder Nagar, Ashoka Garden, Bhopal – 462023, Madhya Pradesh.",
      ],
    },
    installNote:
      "If Windows SmartScreen shows a warning, click More info, then Run anyway. The app never moves, copies, or deletes your files.",
    screenshots: [
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/switcher.png",
        width: 1600,
        height: 900,
        caption: "Desktop switcher (Ctrl+Alt+D)",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/quick-panel.png",
        width: 252,
        height: 470,
        caption: "Quick panel on the screen edge",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/add-desktop-quick.png",
        width: 1000,
        height: 690,
        caption: "Add a desktop: name, folder, icons, and category on one page",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/add-desktop-advanced.png",
        width: 1000,
        height: 690,
        caption: "Advanced settings when you need them",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/background.png",
        width: 1000,
        height: 690,
        caption: "Background per desktop",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/desktop-icons.png",
        width: 1000,
        height: 690,
        caption: "Windows desktop icons and icon size",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/system.png",
        width: 1000,
        height: 690,
        caption: "Light or dark mode, screen saver, and default printer",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/apps-schedule.png",
        width: 1000,
        height: 690,
        caption: "Apps and schedule per desktop",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/security.png",
        width: 1000,
        height: 690,
        caption: "Private folder, PIN lock, and encryption",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/notes.png",
        width: 380,
        height: 520,
        caption: "Notes and to-dos per desktop",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/search.png",
        width: 760,
        height: 560,
        caption: "Search files in all desktops",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/time-report.png",
        width: 800,
        height: 600,
        caption: "Time report per desktop",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/screenshot-save.png",
        width: 560,
        height: 476,
        caption: "Quick screenshot saved into a desktop",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/email-popup.png",
        width: 640,
        height: 594,
        caption: "E-mail a desktop as ZIP",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/file-search.png",
        width: 640,
        height: 594,
        caption: "Pick files to send to another PC",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/send-to-pc.png",
        width: 580,
        height: 345,
        caption: "Send files to a PC on your network",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/receive-files.png",
        width: 620,
        height: 573,
        caption: "Receive files with a confirmation code",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/ip-chat.png",
        width: 840,
        height: 560,
        caption: "IP Chat on your office network",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/general-settings.png",
        width: 920,
        height: 640,
        caption: "General settings, including own shortcuts on each desktop",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/shortcuts.png",
        width: 920,
        height: 640,
        caption: "Keyboard shortcuts",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/ip-chat-settings.png",
        width: 920,
        height: 640,
        caption: "IP Chat & sharing settings",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/backup-restore.png",
        width: 920,
        height: 640,
        caption: "Backup & restore",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/licence-settings.png",
        width: 920,
        height: 640,
        caption: "Licence settings",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/licence-trial.png",
        width: 660,
        height: 460,
        caption: "Activate with a licence key",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/licence-expired.png",
        width: 660,
        height: 477,
        caption: "After the trial: enter a licence key",
      },
    ],
    features: [
      {
        title: "Separate desktops",
        description:
          "Each desktop is a folder on any drive. Explorer still works as usual, and shortcuts installed for all users can stay on the Default desktop only.",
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
      {
        title: "Schedule & apps per desktop",
        description:
          "Switch to a desktop at set times, and open its programs, files, folders, and web pages automatically.",
      },
      {
        title: "PIN lock & encryption",
        description:
          "Ask for a PIN before opening a desktop, and encrypt its files with Windows EFS on Pro editions.",
      },
      {
        title: "Backup, restore & Hindi",
        description:
          "Move all desktops to a new PC with one backup file. The full interface is also available in Hindi.",
      },
      {
        title: "Search all desktops",
        description:
          "Find any file or folder in every desktop at once with Ctrl+Alt+F, then open it or jump to its desktop.",
      },
      {
        title: "Notes & to-dos per desktop",
        description:
          "Keep a to-do list and a note for each desktop. They open when you switch, and open to-dos show on the switcher.",
      },
      {
        title: "Time report",
        description:
          "See how much time you spend on each desktop by day, week, or month, and export it to Excel.",
      },
      {
        title: "Quick panel",
        description:
          "A slim handle on the screen edge opens a panel to switch desktops and reach search, capture, notes, and chat in one click.",
      },
      {
        title: "Screenshots & clipboard",
        description:
          "Capture an area with Ctrl+Alt+S, or save what you copied, straight into any desktop as a file.",
      },
      {
        title: "Screen recording",
        description:
          "Record the screen to an MP4 video with Ctrl+Alt+R, then save it into the desktop of your choice.",
      },
    ],
    keywords: ["Multi Desktop Manager", "multiple desktops Windows", "virtual desktop folders", "desktop switcher", "IP chat", "TechVanta Labs"],
    releases: [
      {
        version: "1.14.1",
        date: "13 November 2026",
        notes: [
          "Licence protection: changing the PC's date backwards no longer extends a time-limited licence or the free trial.",
          "When the PC is online, the app checks the correct date and when its free trial started with multidesk.techvantalabs.com, so reinstalling Windows does not restart the trial. Only an anonymous code made from the PC's hardware is sent. The app works offline as before.",
          "Paid lifetime licences are not affected.",
        ],
      },
      {
        version: "1.14.0",
        date: "12 November 2026",
        notes: [
          "Your licence is now tied to the PC's hardware. After a Windows reinstall on the same PC, the same key works again, with no new purchase. New keys are issued for the hardware-based machine code.",
          "Old keys can be exchanged once, free: the licence window now shows an upgrade code. Send the old key and the upgrade code to get a hardware-based key.",
          "A new PC or a replaced motherboard needs a new licence.",
          "The licence window is clearer, and you can buy a licence online at multidesk.techvantalabs.com/shop.",
          "The free trial is 7 days per PC.",
          "Fixes and small improvements.",
        ],
      },
      {
        version: "1.13.0",
        date: "17 October 2026",
        notes: [
          "Simpler Add desktop: the name, the folder, the Windows desktop icons, and the category are on one page, so a new desktop is ready in a few clicks.",
          "Everything else — background, Windows mode, screen saver and printer, apps and schedule, PIN and privacy, Primary desktop, and card colour — is under Advanced settings → Show. The defaults are fine for a new desktop.",
          "Editing an existing desktop still shows all settings.",
        ],
      },
      {
        version: "1.12.0",
        date: "12 October 2026",
        notes: [
          "Own shortcuts on each desktop (optional, Settings → General): shortcuts that programs install for all users appear only on the Default desktop, so each desktop shows only its own icons and deleting an icon removes it from that desktop only. Windows asks once for administrator permission; the shared Public desktop files are never changed and other Windows users are not affected.",
          "When a program is later installed for all users, the app notices its new shortcut and offers to put it on the active desktop.",
          "Turning the option off, Restore Windows default desktop, and uninstalling bring the shared shortcuts back on every desktop.",
          "Quick panel: opens only beside the panel (not in the screen corners), stays open while the mouse is on it, and no longer opens and closes in a loop.",
        ],
      },
      {
        version: "1.11.2",
        date: "12 October 2026",
        notes: [
          "Fixed: switching desktops could fail and roll back on PCs with many desktop icons, for example when the Desktop is backed up by OneDrive. Shortcuts on the shared Public desktop were wrongly read as the old desktop still being shown.",
          "Clearer logs when a switch fails, including whether OneDrive or a policy moved the Desktop folder back.",
          "Smaller log files: a repeated diagnostic line is now written at most once per minute.",
        ],
      },
      {
        version: "1.11.1",
        date: "11 October 2026",
        notes: [
          "Clearer icons in drop-down menus and lists, using the standard Windows icon set.",
          "More of the Hindi interface translated: two privacy status messages and the None and Other category choices in the desktop editor.",
        ],
      },
      {
        version: "1.11.0",
        date: "11 October 2026",
        notes: [
          "Quick panel: a slim handle on the right or left screen edge slides in a panel when the mouse rests on it — quick switch between desktops plus tiles for Desktops, Search, Screenshot, Record, Clipboard, Quick note, Notes, Email ZIP, IP Chat, Time, New desktop, and Settings. It never takes the focus, stays out of Alt+Tab and captures, and hides while a full-screen app is in front (Settings → General).",
          "Quick capture: Ctrl+Alt+S takes a screenshot of an area (drag a rectangle, or click for the whole screen) and saves it as a PNG into the desktop you choose, also copied to the clipboard.",
          "Save the clipboard into a desktop: a picture becomes a PNG, text a TXT file, and copied files or folders are copied in. Nothing is ever overwritten.",
          "Quick note: add a line to a desktop's to-do list or note without opening it.",
          "Screen recording: Ctrl+Alt+R records the screen under the mouse to an H.264 MP4 video with a 3-2-1 countdown and a Stop bar that stays out of the video; then save it into a desktop or discard it. Video only, without sound, for now.",
          "All new screens are also available in Hindi.",
        ],
      },
      {
        version: "1.10.0",
        date: "11 October 2026",
        notes: [
          "Search all desktops: Ctrl+Alt+F (or tray → Search Files…) finds files and folders by name in every desktop at once. Enter opens, Ctrl+Enter shows in folder, Shift+Enter switches to its desktop. Desktops with a PIN are not searched.",
          "Notes and to-dos per desktop: a small notes window with a to-do list and a free note, saved automatically and shown when you switch to that desktop. Open to-dos appear on the switcher card and in the tray, and are part of backups.",
          "Time report: minutes spent on each desktop per day while you are active (not locked, asleep, or idle for more than 5 minutes), for today, yesterday, this or last week, and this or last month, with a per-day list and CSV export for Excel. Stored only on this PC and can be turned off or cleared.",
          "All new screens are also available in Hindi.",
        ],
      },
      {
        version: "1.9.0",
        date: "11 October 2026",
        notes: [
          "Backup & restore: save every desktop, its wallpaper, and your settings to one .mdmbackup file and restore it on a new PC, choosing the folder for each desktop.",
          "Schedule: switch to a desktop automatically at set times and days (for example 09:00, Monday to Saturday), with catch-up after the PC was asleep.",
          "Apps per desktop: open programs, files, folders, and web pages after switching — on every switch, on the first switch of the day, or only by the schedule.",
          "Default printer per desktop, set after every switch.",
          "PIN lock: ask for a PIN before switching to, editing, removing, or e-mailing a desktop.",
          "Optional EFS encryption of a desktop's files on Windows Pro, Enterprise, and Education.",
          "Full Hindi interface — Settings → General → Language.",
          "Send logs to support from Settings → Troubleshoot.",
          "Faster switching on PCs where Explorer's desktop view cannot be read.",
        ],
      },
      {
        version: "1.8.0",
        notes: [
          "New private folder: create desktop folders that other Windows users of the PC can neither see nor open, on any NTFS drive.",
          "The installer stays per user and refuses system folders such as Program Files.",
        ],
      },
      {
        version: "1.7",
        notes: [
          "7-day free trial and licence keys bound to your PC (1.7.0).",
          "Compact tray menu for many desktops, grouped by category in a Desktops submenu (1.7.1, 1.7.2).",
        ],
      },
      {
        version: "1.6",
        notes: [
          "IP Chat with PCs on the same Wi-Fi or LAN; the receiver chooses the folder and file names for incoming files (1.6.0).",
          "Redesigned tray menu and a compact chat window (1.6.2).",
          "Windows 11 style Settings and Add desktop; chat contacts show user, PC name, IP address, and active desktop (1.6.3).",
          "Desktop folders private to their Windows user (1.6.4).",
        ],
      },
      {
        version: "1.5",
        notes: [
          "Send files from a desktop to another PC on the same network, encrypted, with a 6-digit confirmation code (1.5.0).",
          "Search in the file picker; the switcher shows Add, Primary, and Active desktops first (1.5.1).",
        ],
      },
      {
        version: "1.4.0",
        notes: ["E-mail a desktop as a ZIP: pick files and folders and attach them to a new e-mail with Ctrl+Alt+M."],
      },
      {
        version: "1.3.0",
        notes: [
          "Background per desktop: picture, solid colour, or slideshow.",
          "Light or dark Windows mode and desktop icon size per desktop.",
        ],
      },
      {
        version: "1.2.0",
        notes: ["Screen saver per desktop and a gallery of the built-in Windows wallpapers."],
      },
      {
        version: "1.1.0",
        notes: ["Icon positions are kept on every switch."],
      },
      {
        version: "1.0",
        notes: [
          "First release: several desktops, each a folder on any drive, with the Ctrl+Alt+D switcher and tray menu.",
          "Windows desktop icons per desktop and a \"Switching to…\" screen while Explorer reloads.",
          "Search and categories (Home, Work, or your own) in the switcher (1.0.9).",
        ],
      },
    ],
  },
];

export function getProductPage(slug: string) {
  return productPages.find((product) => product.slug === slug);
}
