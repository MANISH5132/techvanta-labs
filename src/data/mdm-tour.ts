import type { ProductScreenshot, TourChapter } from "./product-pages";

type StepDef = { file: string; title: string; text: string };
type ChapterDef = { id: string; title: string; intro: string; steps: StepDef[] };

const chapters: ChapterDef[] = [
  {
    id: "switch",
    title: "Switch screens",
    intro:
      "Each screen is its own folder with its own icons and background. Switching changes what Windows shows on your desktop; your files never move.",
    steps: [
      {
        file: "switcher.png",
        title: "Open the switcher",
        text: "Press Ctrl+Alt+D (or click the tray icon) and pick a screen card.",
      },
      {
        file: "quick-panel.png",
        title: "Or use the quick panel",
        text: "Rest the mouse on the edge of your display. The panel slides in with your screens and quick tools.",
      },
    ],
  },
  {
    id: "create",
    title: "Create a screen",
    intro: "Set up a new screen in seconds, then make it look and behave the way you want.",
    steps: [
      {
        file: "add-screen-quick.png",
        title: "Name it and pick a folder",
        text: "Choose a name, a folder, which Windows icons to show and a category. Then click Save screen.",
      },
      {
        file: "add-screen-advanced.png",
        title: "Advanced settings when you need them",
        text: "Open the advanced options only when you want more control, such as the Primary screen and a card colour. The quick form is enough for most screens.",
      },
      {
        file: "background.png",
        title: "A background per screen",
        text: "Give every screen its own picture, colour or slideshow, or keep the current background.",
      },
      {
        file: "screen-icons.png",
        title: "Icons and icon size per screen",
        text: "Choose which Windows icons appear and how big the icons are, separately for each screen.",
      },
      {
        file: "system.png",
        title: "Light/dark mode, screen saver and default printer",
        text: "Each screen can have its own light or dark mode, screen saver and default printer.",
      },
    ],
  },
  {
    id: "smarter",
    title: "Work smarter",
    intro:
      "Small extras that save time during the day. Notes and to-dos are in every plan. Apps and schedule, search, screenshots and the time report are in Standard and Pro.",
    steps: [
      {
        file: "apps-schedule.png",
        title: "Apps and a schedule per screen",
        text: "Programs, files, folders and web pages open when you switch to a screen, and a screen can switch on a schedule.",
      },
      {
        file: "notes.png",
        title: "To-dos and notes per screen",
        text: "Each screen has its own to-do list with priorities, due dates and reminders, plus a Sticky notes tab. Press Ctrl+Alt+N to add one from anywhere.",
      },
      {
        file: "sticky-note.png",
        title: "Sticky notes on the screen",
        text: "A coloured sticky note stays on its screen, with simple formatting and tick-boxes. Pin it to keep it on top, or fold it down to its title.",
      },
      {
        file: "search.png",
        title: "Search files across all screens",
        text: "Find a file in any screen without switching to it first. Screens locked with a PIN are not searched.",
      },
      {
        file: "time-report.png",
        title: "See time spent per screen",
        text: "A simple report shows how long you spent on each screen, by day, week or month, and exports to Excel.",
      },
      {
        file: "screenshot-save.png",
        title: "Quick screenshot saved into a screen",
        text: "Take a screenshot and save it straight into the screen you choose.",
      },
    ],
  },
  {
    id: "privacy",
    title: "Privacy & safety",
    intro: "Keep private screens private, and keep your setup safe.",
    steps: [
      {
        file: "security.png",
        title: "Private folder, PIN lock and encryption",
        text: "A private folder that other Windows users cannot open, an optional PIN lock, and encryption with Windows EFS (this needs Windows Pro, Enterprise or Education).",
      },
      {
        file: "backup-restore.png",
        title: "Backup & restore your setup",
        text: "Save your screens and settings to a file, and bring them back whenever you need.",
      },
      {
        file: "general-settings.png",
        title: "Own shortcuts on each screen (optional)",
        text: "Turn this on and shortcuts that programs install for all users appear only on your Default screen. Windows asks once for administrator permission.",
      },
      {
        file: "shortcuts.png",
        title: "Keyboard shortcuts for everything",
        text: "Switch, create and manage screens without touching the mouse.",
      },
    ],
  },
  {
    id: "network",
    title: "Share on your network",
    intro: "Send files and chat with other PCs in your office. These features are in the Pro plan.",
    steps: [
      {
        file: "file-search.png",
        title: "Pick the files to send",
        text: "Search and choose the files you want to share. Nothing on your PC is changed.",
      },
      {
        file: "send-to-pc-choose.png",
        title: "Choose the PC",
        text: "The app lists PCs on the same network. Pick one, or type its IP address if it is not listed.",
      },
      {
        file: "send-to-pc.png",
        title: "Send with a confirmation code",
        text: "Works on your local network, with no internet needed. The other PC shows the same code, and the files are sent once both codes match.",
      },
      {
        file: "receive-files.png",
        title: "Receive and choose where to save",
        text: "The other PC accepts the files and chooses the screen to save them into.",
      },
      {
        file: "ip-chat.png",
        title: "IP Chat in your office",
        text: "Chat with people on the same network, with no account and no server.",
      },
      {
        file: "email-popup.png",
        title: "E-mail a screen as a ZIP",
        text: "Untick anything you do not want to send, and the app packs the rest into a ZIP for a new e-mail. Your screen is not changed.",
      },
    ],
  },
  {
    id: "licence",
    title: "Plans & licence",
    intro:
      "Try everything free first, then activate when you are ready. Licences come as Basic, Standard or Pro. Every licence includes 1 screen, and you can add more screens any time.",
    steps: [
      {
        file: "licence-trial.png",
        title: "7-day free trial, then activate with a key",
        text: "The trial includes every Pro feature and unlimited screens. When it ends, enter your licence key to keep going.",
      },
      {
        file: "licence-standard.png",
        title: "Your plan, category and screens used",
        text: "After you activate, the licence window shows your plan (here Standard), the category, how many screens you have used and which features are on. A lock marks a feature of a higher plan, and a button offers to upgrade or add screens.",
      },
      {
        file: "switcher-locked.png",
        title: "If a licence allows fewer screens",
        text: "Extra screens show a lock in the switcher. Nothing is deleted or moved, and you can open their folders in Explorer.",
      },
      {
        file: "choose-active-screens.png",
        title: "Choose which screens stay active",
        text: "Pick which screens stay active, up to what your licence allows. The Primary screen is always active, and a higher licence unlocks the rest.",
      },
      {
        file: "upgrade-feature.png",
        title: "A locked feature offers an upgrade",
        text: "Open a feature from a higher plan and the app tells you which plan has it. Nothing you made earlier is lost.",
      },
      {
        file: "shortcuts-locks.png",
        title: "Locks on the shortcuts page too",
        text: "Shortcuts for features of a higher plan show a lock and an Upgrade link.",
      },
      {
        file: "licence-settings.png",
        title: "Your machine code with a Copy button",
        text: "Find it under Settings, Licence. Paste it on the licence store to get your key.",
      },
      {
        file: "licence-expired.png",
        title: "After the trial ends",
        text: "The app asks for a key. Your screens and files stay safe.",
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
