import { buildTour } from "./mdm-tour";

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

export type TourStep = {
  title: string;
  text: string;
  image: { src: string; width: number; height: number; alt: string };
};

export type TourChapter = { id: string; title: string; intro: string; steps: TourStep[] };

export type ProductReleaseSection = { title: string; items: string[] };

export type ProductRelease = {
  version: string;
  date?: string;
  /** One or two sentences: what this release is about, in plain words. */
  summary?: string;
  /** Detailed notes in groups such as "What's new", "How to use it", "Fixed", "Good to know". */
  sections?: ProductReleaseSection[];
  /** Short notes for releases without sections. */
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
  /** Previous product name, shown as a small "Formerly ..." note. */
  formerName?: string;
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
  /** Optional guided tour; when present it replaces the plain screenshot gallery. */
  tour?: TourChapter[];
  features: { title: string; description: string }[];
  keywords: string[];
  // Newest first. The first entry is the version offered for download.
  releases?: ProductRelease[];
};

/**
 * Personal Desktop Screen 2.0.0 is built but not released. Flip this to true on release day: the page then offers 2.0.0
 * (new installer names and download folder) and shows its release notes at the top. While false, the page offers 1.15.0
 * exactly as before. Fill in `date` of the 2.0.0 notes when flipping it.
 */
export const PDS_2_RELEASED = false;

const pds2Release: ProductRelease = {
  version: "2.0.0",
  summary:
    "Multi-Desktop Manager is now Personal Desktop Screen. What you create is a Screen, licences come in three plans, and the licence window shows your plan and screens. Update over version 1.15 and everything stays as it is.",
  sections: [
    {
      title: "What's new",
      items: [
        "New name: Personal Desktop Screen. The app, the installer, the tray menu and the licence store use the new name. The command-line tool is still called mdm.",
        "Screens. What you used to call a desktop is now called a Screen everywhere in the app, in English and in Hindi. Windows' own desktop keeps its name: you can still restore the Windows default desktop at any time.",
        "Plans. Licences now come as Basic, Standard or Pro. Every licence includes 1 screen, and you can add more screens any time. The plan decides which features are on: Basic has separate screens, the PIN-locked private folder, notes and to-dos. Standard adds apps and schedule, search, screenshots, time report, backup and restore, own shortcuts and encryption. Pro adds sending files on your network, IP Chat, screen recording, e-mail as ZIP, organisation keys and priority support.",
        "A clearer licence window. It shows your plan, how many screens you have used out of the screens you have bought, and a button to upgrade.",
        "Upgrade when you need more. Add screens or move to a higher plan from the licence window or your account on the licence store. You get a new key for the same PC.",
      ],
    },
    {
      title: "Updating from 1.15",
      items: [
        "Run the new installer over your existing installation. It is an in-place upgrade: your screens, settings, notes, to-dos and licence stay as they are. No uninstall is needed.",
        "The Start menu shortcut gets the new name. Your files are never moved, copied or deleted.",
      ],
    },
    {
      title: "Good to know",
      items: [
        "Your existing licence keys keep working as full licences, with unlimited screens and every feature.",
        "New keys, bought under the plans, need version 2.0.0 or later. An older version cannot read them, so update first.",
        "If a licence ever allows fewer screens than you have created, nothing is deleted or moved. The extra screens are only locked until you add screens or a key that covers them, and the Windows default desktop is always reachable.",
        "Every new screen and message is also available in Hindi.",
      ],
    },
  ],
  notes: [],
};

function pdsDownloads(): ProductDownload[] {
  const file = PDS_2_RELEASED
    ? (arch: string) => `/downloads/personal-desktop-screen/PersonalDesktopScreenSetup-2.0.0-${arch}.exe`
    : (arch: string) => `/downloads/multi-desktop-manager/MultiDesktopSetup-1.15.0-${arch}.exe`;
  return [
    {
      platform: "windows-x64",
      label: "Download for Windows",
      detail: "64-bit installer · .exe",
      href: file("x64"),
      size: "52.8 MB",
    },
    {
      platform: "windows-x86",
      label: "Download for Windows (32-bit)",
      detail: "32-bit installer · .exe",
      href: file("x86"),
      size: "48.2 MB",
    },
  ];
}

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
    slug: "personal-desktop-screen",
    title: "Personal Desktop Screen",
    tagline: "Your Space. Your Files. Your Control.",
    formerName: "Multi-Desktop Manager",
    description:
      "Create Your Personal Desktop Screen to Protect & Manage Important Files. Keep a separate Screen for every client, project, or person. Each Screen is a folder you choose, with its own wallpaper and icon layout, and you switch between them in a second.",
    logo: "/products/multidesktoplogo.png",
    version: PDS_2_RELEASED ? "2.0.0" : "1.15.0",
    requirements: "Windows 10 or Windows 11 · no admin rights needed",
    supportedPlatforms: ["windows-x64", "windows-x86"],
    downloads: pdsDownloads(),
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
        caption: "Screen switcher (Ctrl+Alt+D)",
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
        caption: "Add a screen: name, folder, icons, and category on one page",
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
        caption: "Background per screen",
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
        caption: "Apps and schedule per screen",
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
        caption: "Notes and to-dos per screen",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/search.png",
        width: 760,
        height: 560,
        caption: "Search files in all screens",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/time-report.png",
        width: 800,
        height: 600,
        caption: "Time report per screen",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/screenshot-save.png",
        width: 560,
        height: 476,
        caption: "Quick screenshot saved into a screen",
      },
      {
        src: "/products/screens/multi-desktop-manager/v1.11.1/email-popup.png",
        width: 640,
        height: 594,
        caption: "E-mail a screen as ZIP",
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
        caption: "General settings, including own shortcuts on each screen",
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
        title: "Plans and your licence window",
        description:
          "Choose Basic, Standard or Pro, with 1 screen included and more screens any time. From version 2.0.0 the licence window shows your plan and the screens you have used, and lets you upgrade.",
      },
      {
        title: "Separate screens",
        description:
          "Each screen is a folder on any drive. Explorer still works as usual, and shortcuts installed for all users can stay on the Windows default desktop only.",
      },
      {
        title: "Own look per screen",
        description:
          "Wallpaper, slideshow, light or dark mode, desktop icons, and screen saver are saved for each screen.",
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
        title: "E-mail a screen as ZIP",
        description:
          "Pick files and folders from a screen and attach them as one ZIP to a new e-mail with Ctrl+Alt+M.",
      },
      {
        title: "Private per Windows user",
        description:
          "Each Windows user gets their own screens, and screen folders can be locked so other users cannot open them.",
      },
      {
        title: "Schedule & apps per screen",
        description:
          "Switch to a screen at set times, and open its programs, files, folders, and web pages automatically.",
      },
      {
        title: "PIN lock & encryption",
        description:
          "Ask for a PIN before opening a screen, and encrypt its files with Windows EFS on Pro editions.",
      },
      {
        title: "Backup, restore & Hindi",
        description:
          "Move all screens to a new PC with one backup file. The full interface is also available in Hindi.",
      },
      {
        title: "Search all screens",
        description:
          "Find any file or folder in every screen at once with Ctrl+Alt+F, then open it or jump to its screen.",
      },
      {
        title: "Notes & to-dos per screen",
        description:
          "Each screen has its own to-do list (priorities, due dates, reminders, sub-tasks) and coloured sticky notes that appear only on that screen. Ctrl+Alt+N adds one from anywhere, and open and overdue counts show on the switcher, tray and quick panel.",
      },
      {
        title: "Time report",
        description:
          "See how much time you spend on each screen by day, week, or month, and export it to Excel.",
      },
      {
        title: "Quick panel",
        description:
          "A slim handle on the screen edge opens a panel to switch screens and reach search, capture, notes, and chat in one click.",
      },
      {
        title: "Screenshots & clipboard",
        description:
          "Capture an area with Ctrl+Alt+S, or save what you copied, straight into any screen as a file.",
      },
      {
        title: "Screen recording",
        description:
          "Record the screen to an MP4 video with Ctrl+Alt+R, then save it into the screen of your choice.",
      },
    ],
    keywords: ["Personal Desktop Screen", "Multi-Desktop Manager", "multiple screens Windows", "virtual desktop folders", "screen switcher", "IP chat", "TechVanta Labs"],
    releases: [
      ...(PDS_2_RELEASED ? [pds2Release] : []),
      {
        version: "1.15.0",
        date: "13 November 2026",
        summary:
          "Notes and to-dos are now a real planner for each desktop: a modern hub window, coloured sticky notes on the desktop itself, and to-dos with priorities, due dates and reminders. Your existing notes and to-dos are kept.",
        sections: [
          {
            title: "What's new: the Notes & to-dos hub",
            items: [
              "Every desktop has its own hub with two tabs, To-dos and Notes. Open it from the tray menu, the quick panel or the switcher card of the desktop.",
              "Quick add understands plain words: type \"Call Ravi tomorrow 5pm !high\" and press Enter. The app reads the date, the time and the priority and shows you a preview before adding it. Words like today, tomorrow, a time such as 5pm, and !low, !medium or !high work at the start or end of the text.",
              "Each to-do can have a priority with a coloured flag, a due date and time, a reminder, one level of sub-tasks and its own note.",
              "Filters: All, Today, Upcoming, Overdue and Done. Overdue items are shown in red. Finished items fold into a \"Done (n)\" section, and Clear completed tidies the list.",
              "Drag to reorder. Delete shows an Undo bar, so nothing is lost by a wrong click.",
              "Reminders: at the due time a small popup reminds you. If you miss it, the item stays in the Overdue filter until you finish it.",
            ],
          },
          {
            title: "What's new: sticky notes",
            items: [
              "Sticky notes float on the desktop itself, like paper notes on a monitor. Choose from six soft colours, add a title, resize them, fold them down to the title, or keep one on top of other windows.",
              "Simple formatting: bold, italic, bullet lines, and checkbox lines. Type [ ] to start a checkbox and click it to tick it.",
              "A sticky note belongs to its desktop. It appears when that desktop is active and hides when you switch away. Tick \"Show on all desktops\" for a note you always need.",
              "Notes save while you type, and each note remembers its position and size.",
            ],
          },
          {
            title: "Faster to use",
            items: [
              "Search across the notes and to-dos of this desktop, or tick All desktops to search everywhere. Desktops locked with a PIN are not searched.",
              "Keyboard: Ctrl+N new note, Ctrl+T new to-do, Ctrl+F search. Ctrl+Alt+N adds a note or to-do to the active desktop from anywhere in Windows. You can see it in Settings → Keyboard shortcuts.",
              "Open and overdue counts show in the tray menu, the quick panel and on the desktop cards in the switcher.",
            ],
          },
          {
            title: "Good to know",
            items: [
              "Updating keeps everything: your to-dos come across unchanged, and the old single note of each desktop becomes its first sticky note.",
              "Backup & restore now includes notes, sticky notes and to-dos. Older backups still restore.",
              "Every new screen and message is also available in Hindi.",
              "If you ever go back to version 1.14 or older, sticky notes are not shown there. Keep 1.15 to keep them.",
            ],
          },
        ],
        notes: [],
      },
      {
        version: "1.14.1",
        date: "13 November 2026",
        summary:
          "A safety update for licences and the free trial. Nothing changes in how you use your desktops, and paid lifetime licences keep working exactly as before.",
        sections: [
          {
            title: "What's new",
            items: [
              "Changing the PC's date backwards no longer gives extra time. Before, someone could set the Windows date to an earlier day to keep a time-limited licence or the 7-day trial running. Now the app compares today's date with the date your key was made and with the last time the app ran. If the date is clearly earlier, it asks you to set the correct date and time.",
              "Reinstalling or formatting Windows no longer restarts the free trial. When the PC is online, the app records with our server the day this PC's trial started, using the PC's hardware code. After a fresh Windows install, the app finds the original start day again, so the trial continues from where it was instead of starting a new 7 days.",
              "The correct date is checked online. When the PC is online, the app also reads the correct date from our server, once after start-up and then once a day. If the PC clock is more than a day and a half behind, the same date message appears.",
            ],
          },
          {
            title: "Your privacy",
            items: [
              "Only three things are sent: an anonymous code made from the PC's hardware with a one-way hash (the real hardware ID cannot be worked out from it), whether it is a hardware or a Windows code, and the app version.",
              "No name, e-mail, files, desktop names or usage data are sent. Our server does not store your IP address.",
              "This is described in the licence window, in the licence terms (EULA) and in our Privacy Policy.",
            ],
          },
          {
            title: "Good to know",
            items: [
              "The app still works fully offline. If there is no internet, or our server cannot be reached, the app simply skips the online check. You never see an error for it.",
              "Paid lifetime licences are not affected. The date rule only matters for time-limited keys and the free trial.",
              "Small time changes are ignored: time zones, daylight saving and small clock corrections (up to 36 hours) do not trigger the message.",
              "If you see the date message, set the correct date and time in Windows (Settings → Time & language → Date & time → Set time automatically) and open the app again.",
            ],
          },
        ],
        notes: [],
      },
      {
        version: "1.14.0",
        date: "12 November 2026",
        summary:
          "Your licence now belongs to the PC itself, not to the Windows installation. You can reinstall Windows on the same PC and keep using the same key.",
        sections: [
          {
            title: "What's new",
            items: [
              "Hardware-based machine code. The machine code shown in the licence window is now made from the PC's hardware (the motherboard's ID), read without administrator rights. Codes made this way start with H-. Because the hardware does not change when Windows is reinstalled, a key made for this code keeps working after a reinstall or format of the same PC, with no new purchase.",
              "If a PC does not report a hardware ID, the app falls back to the motherboard serial number and, as a last resort, to the Windows ID (code starting with F-). Such keys may need a free exchange after a reinstall.",
              "Free one-time exchange for older keys. Keys bought before 1.14.0 were made for the Windows ID, which changes when Windows is reinstalled. The licence window now shows an upgrade code. Send the old key and the upgrade code (or use Swap old key on the licence store) to get a new hardware-based key once, free of charge.",
              "Buy online. You can now buy a licence on multidesk.techvantalabs.com/shop with UPI, card or net banking (Razorpay), get a GST invoice by e-mail, and make the key yourself by pasting the machine code. Packs for 1, 10, 50 and 100 PCs are available.",
              "A clearer licence window shows your status (trial, licensed or ended), the machine code with a Copy button, the days left in the trial and where to buy.",
            ],
          },
          {
            title: "Changed",
            items: [
              "The free trial is 7 days per PC.",
              "The licence terms (EULA) now explain the same-PC rule: a licence is for one PC and cannot be refunded or transferred. Reinstalling Windows on that PC is fine, but a new PC or a replaced motherboard needs a new licence.",
              "Old keys keep working on the same Windows installation. Nothing stops working when you update.",
            ],
          },
          {
            title: "Fixed",
            items: [
              "The licence record is kept in several places and repaired automatically. A partly deleted or damaged record no longer removes a paid key, and the best valid key on the PC is always the one used.",
              "The command-line tool (mdm status) only reads the licence and never changes it.",
            ],
          },
        ],
        notes: [],
      },
      {
        version: "1.13.0",
        date: "17 October 2026",
        summary: "Creating a new desktop is now much quicker: only the basics are asked first.",
        sections: [
          {
            title: "What's new",
            items: [
              "A simpler Add desktop page. It shows only what you need to start: the desktop's name, its folder, which Windows desktop icons to show (This PC, Recycle Bin, etc.) and a category such as Work, Study or Personal. Click Create and the desktop is ready.",
              "Everything else is under Advanced settings → Show: background and Windows colour mode, screen saver and default printer, apps to open and schedule, PIN lock and privacy, Primary desktop, and the card colour. The defaults are sensible, so most people never need to open it.",
            ],
          },
          {
            title: "Good to know",
            items: [
              "When you edit an existing desktop, all settings are still shown on one page, as before.",
              "Nothing changes for desktops you already have.",
            ],
          },
        ],
        notes: [],
      },
      {
        version: "1.12.0",
        date: "12 October 2026",
        summary:
          "Each desktop can now show only its own icons, and the quick panel on the screen edge behaves calmly.",
        sections: [
          {
            title: "What's new: own shortcuts on each desktop",
            items: [
              "Why: programs that install for all users put their shortcuts in Windows' shared Public desktop. Windows shows those shortcuts on every desktop, and deleting one there deleted it everywhere.",
              "What it does: turn on Settings → General → Own shortcuts on each desktop. The shared shortcuts are then shown only on your Default desktop, every other desktop shows only its own icons, and deleting an icon removes it from that desktop only.",
              "Windows asks once for administrator permission when you turn it on. This is the only feature that asks for it, and only if you choose to use it.",
              "Safe by design: the shared Public desktop files are never changed, moved or deleted, and other Windows users of the PC are not affected.",
              "When a program is later installed for all users, the app notices its new shortcut and offers to add it to the desktop you are using.",
              "Turning the option off, using Restore Windows default desktop, or uninstalling the app brings the shared shortcuts back on every desktop.",
            ],
          },
          {
            title: "Fixed: quick panel",
            items: [
              "The quick panel now opens only when the mouse rests on the screen edge next to the panel, not in the screen corners.",
              "It stays open while the mouse is on it and closes smoothly when you move away.",
              "It no longer opens and closes again and again when the mouse stays on the screen edge.",
            ],
          },
        ],
        notes: [],
      },
      {
        version: "1.11.2",
        date: "12 October 2026",
        summary: "A reliability fix for switching desktops on PCs with many icons or a OneDrive-backed Desktop.",
        sections: [
          {
            title: "Fixed",
            items: [
              "Switching desktops could fail and roll back to the previous desktop on some PCs, for example when the Desktop is backed up by OneDrive or has many icons. After a switch, the app checks that Windows really shows the new desktop. It wrongly counted shortcuts from the shared Public desktop (which Windows shows on every desktop) as signs that the old desktop was still visible. Those shortcuts are now ignored, and the check looks at how many of each desktop's own icons are visible instead of single names.",
            ],
          },
          {
            title: "Improved",
            items: [
              "When a switch does fail, the log now says why, including whether OneDrive or a company policy moved the Desktop folder back. This makes support much faster.",
              "Smaller log files: a diagnostic line that used to repeat many times is now written at most once per minute.",
            ],
          },
        ],
        notes: [],
      },
    ],
  },
];

const mdm = productPages.find((p) => p.slug === "personal-desktop-screen");
if (mdm) mdm.tour = buildTour(mdm.title, "/products/screens/multi-desktop-manager/v1.11.1", mdm.screenshots);

export function getProductPage(slug: string) {
  return productPages.find((product) => product.slug === slug);
}
