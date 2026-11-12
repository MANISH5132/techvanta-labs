import type { ProductScreenshot, TourChapter } from "./product-pages";

type StepDef = { file: string; title: string; text: string };
type ChapterDef = { id: string; title: string; intro: string; steps: StepDef[] };

const chapters: ChapterDef[] = [
  {
    id: "switch",
    title: "Switch desktops",
    intro:
      "Each desktop is its own folder with its own icons and background. Switching changes what Windows shows on your desktop; your files never move.",
    steps: [
      {
        file: "switcher.png",
        title: "Open the switcher",
        text: "Press Ctrl+Alt+D (or click the tray icon) and pick a desktop card.",
      },
      {
        file: "quick-panel.png",
        title: "Or use the quick panel",
        text: "Rest the mouse on the screen edge. The panel slides in with your desktops and quick tools.",
      },
    ],
  },
  {
    id: "create",
    title: "Create a desktop",
    intro: "Set up a new desktop in seconds, then make it look and behave the way you want.",
    steps: [
      {
        file: "add-desktop-quick.png",
        title: "Name it and pick a folder",
        text: "Choose a name, a folder, which Windows icons to show and a category. Then click Create.",
      },
      {
        file: "add-desktop-advanced.png",
        title: "Advanced settings when you need them",
        text: "Open the advanced options only when you want more control. The quick form is enough for most desktops.",
      },
      {
        file: "background.png",
        title: "A background per desktop",
        text: "Give every desktop its own picture or colour so you always know where you are.",
      },
      {
        file: "desktop-icons.png",
        title: "Icons and icon size per desktop",
        text: "Choose which icons appear and how big they are, separately for each desktop.",
      },
      {
        file: "system.png",
        title: "Light/dark mode, screen saver and default printer",
        text: "Each desktop can have its own light or dark mode, screen saver and default printer.",
      },
    ],
  },
  {
    id: "smarter",
    title: "Work smarter",
    intro: "Small extras that save time during the day.",
    steps: [
      {
        file: "apps-schedule.png",
        title: "Apps and a schedule per desktop",
        text: "Apps open when you switch to a desktop, and a desktop can switch on a schedule.",
      },
      {
        file: "notes.png",
        title: "Notes, sticky notes and to-dos per desktop",
        text: "Each desktop has its own to-do list with priorities, due dates and reminders, plus coloured sticky notes that stay on that desktop. Press Ctrl+Alt+N to add one from anywhere.",
      },
      {
        file: "search.png",
        title: "Search files across all desktops",
        text: "Find a file in any desktop without switching to it first.",
      },
      {
        file: "time-report.png",
        title: "See time spent per desktop",
        text: "A simple report shows how long you spent on each desktop.",
      },
      {
        file: "screenshot-save.png",
        title: "Quick screenshot saved into a desktop",
        text: "Take a screenshot and save it straight into the desktop you choose.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy & safety",
    intro: "Keep private desktops private, and keep your setup safe.",
    steps: [
      {
        file: "security.png",
        title: "Private folder, PIN lock and encryption",
        text: "Other Windows users cannot see your private desktops.",
      },
      {
        file: "backup-restore.png",
        title: "Backup & restore your setup",
        text: "Save your desktops and settings to a file, and bring them back whenever you need.",
      },
      {
        file: "general-settings.png",
        title: "Own shortcuts on each desktop (optional)",
        text: "Shortcuts installed for all users show only on the Default desktop.",
      },
      {
        file: "shortcuts.png",
        title: "Keyboard shortcuts for everything",
        text: "Switch, create and manage desktops without touching the mouse.",
      },
    ],
  },
  {
    id: "network",
    title: "Share on your network",
    intro: "Send files and chat with other PCs in your office.",
    steps: [
      {
        file: "send-to-pc.png",
        title: "Send files to a PC on your network",
        text: "Works on your local network. No internet needed.",
      },
      {
        file: "file-search.png",
        title: "Pick the files to send",
        text: "Search and choose the files you want to share.",
      },
      {
        file: "receive-files.png",
        title: "Receive with a confirmation code",
        text: "The other PC confirms with a code before anything is received.",
      },
      {
        file: "ip-chat.png",
        title: "IP Chat in your office",
        text: "Chat with people on the same network, with no account and no server.",
      },
      {
        file: "email-popup.png",
        title: "E-mail a desktop as a ZIP",
        text: "Pack a desktop into a ZIP file and send it by e-mail.",
      },
    ],
  },
  {
    id: "licence",
    title: "Licence",
    intro: "Try everything free first, then activate when you are ready.",
    steps: [
      {
        file: "licence-trial.png",
        title: "7-day free trial, then activate with a key",
        text: "Use the full app for 7 days. After that, enter your licence key to keep going.",
      },
      {
        file: "licence-settings.png",
        title: "Your machine code with a Copy button",
        text: "Paste it on the licence store to get your key.",
      },
      {
        file: "licence-expired.png",
        title: "After the trial ends",
        text: "The app asks for a key. Your desktops and files stay safe.",
      },
    ],
  },
];

export function buildTour(productTitle: string, base: string, screenshots: ProductScreenshot[]): TourChapter[] {
  return chapters.map((chapter) => ({
    id: chapter.id,
    title: chapter.title,
    intro: chapter.intro,
    steps: chapter.steps.map((step) => {
      const src = `${base}/${step.file}`;
      const shot = screenshots.find((s) => s.src === src);
      if (!shot) throw new Error(`Tour screenshot not found: ${src}`);
      return {
        title: step.title,
        text: step.text,
        image: { src, width: shot.width, height: shot.height, alt: `${productTitle}: ${step.title}` },
      };
    }),
  }));
}
