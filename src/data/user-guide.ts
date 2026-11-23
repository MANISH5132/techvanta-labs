import { grievanceOfficer, licencePolicy } from "./site";

// Content of the Personal Desktop Screen user guide (web page and PDF). Wording follows the app and the product
// tour in mdm-tour.ts. Screenshots are the real 2.0.1 English set. The installer pictures were taken from the real
// Inno Setup wizard (see scripts/user-guide/README.md).

export const GUIDE_PATH = "/products/personal-desktop-screen/user-guide";
export const GUIDE_PDF_PATH = "/products/personal-desktop-screen/Personal-Desktop-Screen-User-Guide.pdf";
export const GUIDE_VERSION = "2.0.1";
export const GUIDE_DATE = "23 November 2026";
export const SHOT_BASE = "/products/screens/personal-desktop-screen/v2.0.1";

export type PlanName = "Basic" | "Standard" | "Pro";
export type CalloutKind = "tip" | "note" | "warning";
export type Callout = { kind: CalloutKind; title?: string; text: string };
/** `file` is relative to SHOT_BASE. */
export type GuideImage = { file: string; alt: string };
export type GuideStep = {
  text: string;
  detail?: string;
  image?: GuideImage;
  /** A screenshot still to be taken on Windows. Shown as a small "picture to be added" note, never as a fake picture. */
  missingShot?: string;
  callout?: Callout;
};

export type GuideBlock =
  | { type: "h3"; text: string; plan?: PlanName }
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "steps"; steps: GuideStep[] }
  | { type: "callout"; kind: CalloutKind; title?: string; text: string }
  | { type: "figure"; image: GuideImage; caption?: string }
  | { type: "table"; caption: string; head: string[]; rows: string[][] }
  | { type: "faq"; items: { q: string; a: string }[] }
  | { type: "planTable" }
  | { type: "grievance" };

export type GuideChapter = { id: string; title: string; summary: string; blocks: GuideBlock[] };

const img = (file: string, alt: string): GuideImage => ({ file, alt });
const tip = (text: string, title?: string): Callout => ({ kind: "tip", text, title });
const warn = (text: string, title?: string): Callout => ({ kind: "warning", text, title });

export const guideChapters: GuideChapter[] = [
  /* 1 ------------------------------------------------------------------------------------------------------- */
  {
    id: "getting-started",
    title: "Getting started",
    summary: "What Personal Desktop Screen is, and the few words used in this guide.",
    blocks: [
      {
        type: "p",
        text: "Personal Desktop Screen is a Windows program. It lets you keep a separate desktop for every client, project or person, and switch between them in a second.",
      },
      {
        type: "p",
        text: "Each separate desktop is called a screen. A screen is a folder that you choose, on any drive. Only one screen is active at a time. When you switch, Windows shows the files, the wallpaper and the icon layout of that screen. Everything else works like the normal Windows desktop: right-click, New folder, drag and drop and shortcuts.",
      },
      {
        type: "callout",
        kind: "note",
        title: "Your files are safe",
        text: "The app never moves, copies or deletes your files when you switch. It does not need administrator rights. The only exception is one optional setting, Own shortcuts on each screen, which asks Windows for permission once.",
      },
      { type: "h3", text: "Some ideas for screens" },
      {
        type: "list",
        items: [
          "Office: work files and the programs you use at work.",
          "Family photos: pictures and videos, kept away from work.",
          "Accounts: files that only you should see, locked with a PIN.",
          "One screen for each client or project, with its own wallpaper so you always know where you are.",
        ],
      },
      { type: "h3", text: "Words used in this guide" },
      {
        type: "table",
        caption: "Words used in this guide",
        head: ["Word", "What it means"],
        rows: [
          ["Screen", "A separate desktop. It is a folder you choose, with its own wallpaper, icons and settings."],
          ["Primary screen", "The screen Windows starts with after you sign in. It is marked with a star."],
          ["Switcher", "The full-screen window with one card for each screen. Press Ctrl+Alt+D to open it."],
          ["Quick panel", "A slim panel at the edge of your display with your screens and quick tools."],
          ["Tray icon", "The small icon near the clock. Click it to open the switcher, or right-click for the menu."],
          ["Machine code", "A code that identifies your PC. You need it to buy a licence."],
          ["Licence key", "The text you receive after buying. You enter it in the app to activate it."],
          ["Plan", "Basic, Standard or Pro. The plan decides which features are on."],
        ],
      },
      {
        type: "p",
        text: "You can try everything free for 7 days. After that you buy a licence for each PC. Chapter 9 explains plans and licences.",
      },
    ],
  },

  /* 2 ------------------------------------------------------------------------------------------------------- */
  {
    id: "install",
    title: "Install and first start",
    summary: "Download, install and start the app for the first time.",
    blocks: [
      { type: "h3", text: "What you need" },
      {
        type: "table",
        caption: "System requirements",
        head: ["Item", "Requirement"],
        rows: [
          ["Windows", "Windows 10 or Windows 11"],
          ["Installer", "64-bit (x64) for most PCs. A 32-bit (x86) installer is also available."],
          ["Download size", "About 55 MB (64-bit) or 50 MB (32-bit)"],
          ["Disk space", "About 190 MB free. The setup shows the exact figure."],
          ["Administrator rights", "Not needed. The app installs for your own Windows user."],
          ["Internet", "Only to download and to buy a licence. The app works offline."],
        ],
      },
      { type: "h3", text: "Download the installer" },
      {
        type: "steps",
        steps: [
          {
            text: "Open https://techvantalabs.com/products/personal-desktop-screen in your browser.",
          },
          {
            text: "Click Download for Windows. This is the 64-bit installer.",
            detail:
              "If you are not sure whether your PC is 64-bit, open Windows Settings, then System, then About, and look at System type. If it says 32-bit, use Download for Windows (32-bit).",
          },
          {
            text: "Wait for the download to finish. The file is called PersonalDesktopScreenSetup-2.0.1-x64.exe (or -x86.exe for 32-bit).",
            callout: tip("Your browser may ask if you want to keep the file. Choose Keep. Download only from our website."),
          },
        ],
      },
      { type: "h3", text: "If Windows shows a warning" },
      {
        type: "p",
        text: "The installer is not digitally signed yet. This is the truth for version 2.0.1. Because of this, Windows SmartScreen may show a blue window called Windows protected your PC when you open it.",
      },
      {
        type: "steps",
        steps: [
          { text: "In the blue window, click More info.", missingShot: "windows-smartscreen" },
          {
            text: "Click Run anyway. Setup now starts.",
            callout: warn("Click Run anyway only for a file you downloaded from techvantalabs.com. Never do it for a file from an e-mail or an unknown website."),
          },
        ],
      },
      { type: "h3", text: "Run the setup" },
      {
        type: "p",
        text: "Double-click the file you downloaded. Do not use Run as administrator. The app is installed for your own Windows user and needs no administrator rights. The setup is in English. You can change the language of the app later in Settings.",
      },
      {
        type: "steps",
        steps: [
          {
            text: "License Agreement. Read it, choose I accept the agreement and click Next.",
            detail: "If you choose I do not accept the agreement, the Next button stays grey and the app is not installed.",
            image: img("installer/01-licence.png", "Setup wizard, License Agreement page, with the options I accept the agreement and I do not accept the agreement"),
          },
          {
            text: "Select Destination Location. Keep the folder that Setup suggests and click Next.",
            detail:
              "The folder is inside your own user folder, under AppData\\Local\\Programs\\TechVanta\\MultiDesktop. Setup does not allow Program Files, Windows or ProgramData, because those folders are shared by all users of the PC. If you click Browse, choose a folder in your user folder or on another drive.",
            image: img("installer/02-folder.png", "Setup wizard, Select Destination Location page with the suggested folder and a Browse button"),
          },
          {
            text: "Select Additional Tasks. Make sure Start Personal Desktop Screen with Windows is ticked, then click Next.",
            detail:
              "This is recommended. It opens the app when you sign in and makes sure your Primary screen is active. The second choice, Create a desktop shortcut, is optional.",
            image: img("installer/03-tasks.png", "Setup wizard, Select Additional Tasks page with Start with Windows and Create a desktop shortcut"),
          },
          {
            text: "Ready to Install. Check the folder and click Install.",
            detail: "The page also tells you where the app keeps its settings. Nothing is changed outside these folders.",
            image: img("installer/04-ready.png", "Setup wizard, Ready to Install page showing the destination folder and the files to extract"),
          },
          {
            text: "Installing. Wait while Setup copies the files. This takes a short time.",
            detail: "You see each file as it is installed. Everything the app needs is included. Nothing else is downloaded.",
            image: img("installer/05-installing.png", "Setup wizard, Installing page with a progress bar and the list of files being extracted"),
          },
          {
            text: "Installed files. This page lists what was installed. Click Next.",
            image: img("installer/06-installed-files.png", "Setup wizard, Installed files page"),
          },
          {
            text: "Completing the Setup Wizard. Keep Launch Personal Desktop Screen ticked and click Finish.",
            image: img("installer/07-finish.png", "Setup wizard, final page with the Launch Personal Desktop Screen option and a Finish button"),
          },
        ],
      },
      {
        type: "callout",
        kind: "note",
        title: "Installing again over an old version",
        text: "Run the new installer over the old one. Your screens, files, settings, notes and licence stay as they are. You do not need to uninstall first.",
      },
      { type: "h3", text: "Your first start" },
      {
        type: "steps",
        steps: [
          {
            text: "A Welcome to Personal Desktop Screen window opens. Read it, and keep Start Personal Desktop Screen with Windows ticked (recommended).",
            detail:
              "It tells you three things: press Ctrl+Alt+D or click the tray icon to open the switcher, your current desktop is saved as Default and marked as the Primary screen, and your files are never moved, copied or deleted.",
            missingShot: "welcome-window",
          },
          {
            text: "Click Get started. Or click Add a screen now to create your first screen right away.",
          },
          {
            text: "Look near the clock for the Personal Desktop Screen icon. This is the tray icon.",
            detail:
              "If you do not see it, click the small arrow near the clock to show hidden icons. You can drag the icon out to keep it always visible.",
            missingShot: "tray-icon",
          },
        ],
      },
      {
        type: "callout",
        kind: "tip",
        title: "Turn off Auto arrange icons",
        text: "Right-click the Windows desktop, choose View, and turn off Auto arrange icons. Then every screen keeps its own icon positions.",
      },
      {
        type: "callout",
        kind: "warning",
        title: "If your Desktop is backed up by OneDrive",
        text: "The Welcome window shows a warning when OneDrive backs up your Desktop. Switching screens changes which folder is the Desktop, which can make OneDrive report errors. To turn the Desktop backup off: click the OneDrive cloud icon in the taskbar, then the gear, then Settings, Sync and back up, Manage back up, and switch off Desktop. Your files stay where they are.",
      },
      { type: "h3", text: "The tray menu" },
      {
        type: "p",
        text: "Left-click the tray icon to open the switcher. Right-click it to see the menu. It lists your screens (a tick marks the active screen and a star marks the Primary screen), and then these items:",
      },
      {
        type: "list",
        items: [
          "Open Switcher and New Screen",
          "Search Files",
          "Capture: Screenshot, Record Screen, Save Clipboard and Quick Note",
          "Notes and Time Report",
          "Share: Email as ZIP and Send to PC, and IP Chat",
          "Settings",
          "Restore Windows default desktop, and Exit",
        ],
      },
      { type: "h3", text: "Uninstall" },
      {
        type: "steps",
        steps: [
          { text: "Open Windows Settings, then Apps, then Installed apps." },
          { text: "Find Personal Desktop Screen, click the three dots and choose Uninstall." },
        ],
      },
      {
        type: "callout",
        kind: "note",
        title: "Uninstalling keeps your files",
        text: "Before anything is removed, the uninstaller puts your original Windows Desktop folder and wallpaper back. Your screen folders and everything in them stay on your PC.",
      },
    ],
  },

  /* 3 ------------------------------------------------------------------------------------------------------- */
  {
    id: "switching",
    title: "Switching screens",
    summary: "Four quick ways to move from one screen to another.",
    blocks: [
      { type: "h3", text: "The switcher" },
      {
        type: "steps",
        steps: [
          {
            text: "Press Ctrl+Alt+D, or click the tray icon.",
            detail:
              "The switcher opens over your display. There is one card for each screen, with a small preview and the screen name. If another program already uses Ctrl+Alt+D, the app uses Win+Shift+D instead.",
            image: img("switcher.png", "The screen switcher with one card for each screen and an Add screen card"),
          },
          {
            text: "Click a card to switch to that screen. Or use the arrow keys and press Enter.",
            detail: "While the app switches, a Switching to message with a spinner covers the display for a moment. This hides the short flicker while Windows reloads the desktop.",
          },
          {
            text: "Use the extra keys when you want to be quick.",
            detail:
              "Press a number from 1 to 9 to jump to that card. Start typing to search by name, folder or category. Press F2 to rename the selected screen. Right-click a card (or press the Menu key) for more options. Press Esc to close the switcher.",
          },
        ],
      },
      { type: "h3", text: "Next and previous screen" },
      {
        type: "p",
        text: "Press Win+Alt+Right to go to the next screen and Win+Alt+Left to go to the previous screen. You can change these keys in Settings.",
      },
      { type: "h3", text: "The quick panel" },
      {
        type: "steps",
        steps: [
          {
            text: "Rest the mouse on the edge of your display. A slim panel slides in.",
            detail:
              "By default it is on the right edge. It does not take the focus away from the window you are using, and it hides while a full-screen program is in front.",
            image: img("quick-panel.png", "The quick panel with the screens and the tiles Search, Screenshot, Record, Clipboard, Quick note, Notes, Email ZIP, IP Chat, Time, New screen and Settings"),
          },
          {
            text: "Click a screen at the top to switch. Click a tile to open a tool.",
            detail:
              "The tiles are Screens, Search, Screenshot, Record, Clipboard, Quick note, Notes, Email ZIP, IP Chat, Time, New screen and Settings. A small badge on Notes shows how many to-dos are open.",
            image: img("quick-panel-notes.png", "The quick panel with a badge on the Notes tile"),
          },
          { text: "Move the mouse away. The panel slides back." },
        ],
      },
      {
        type: "callout",
        kind: "tip",
        text: "You can switch the quick panel off, or move it to the left edge, in Settings, General, Quick panel.",
      },
      { type: "h3", text: "The tray menu" },
      {
        type: "p",
        text: "Right-click the tray icon and click the name of a screen. If you have many screens, the menu groups them by category.",
      },
      { type: "h3", text: "The Primary screen" },
      {
        type: "p",
        text: "The Primary screen is the one Windows starts with. When Start with Windows is on, the app makes sure the Primary screen is active after you sign in. Your first screen is called Default and is the Primary screen. You can choose another Primary screen in the advanced settings of a screen.",
      },
      {
        type: "callout",
        kind: "note",
        text: "If a screen is locked with a PIN, the app asks for the PIN before you switch to it. If a screen's folder is on a drive that is not connected, the app tells you and stays on the current screen.",
      },
    ],
  },

  /* 4 ------------------------------------------------------------------------------------------------------- */
  {
    id: "create-screen",
    title: "Create and edit a screen",
    summary: "Make a screen, then give it its own look and behaviour.",
    blocks: [
      { type: "h3", text: "Create a screen quickly" },
      {
        type: "steps",
        steps: [
          {
            text: "Open the switcher and click the Add screen card. You can also use New Screen in the tray menu, or New screen in the quick panel.",
          },
          {
            text: "Type a Name. It is shown in the switcher and the tray menu.",
          },
          {
            text: "Choose a Folder. Click New private folder to let the app make one that other Windows users of this PC cannot see or open. Or click Browse and pick any folder.",
            detail:
              "The app does not accept system folders, the root of the system drive, another user's profile, or a folder that another screen already uses. It warns you about network drives, removable drives and folders inside another screen's folder.",
          },
          {
            text: "Under Windows desktop icons, tick the icons you want to see: User's files, This PC, Network, Recycle Bin and Control Panel.",
            detail: "Your own files and shortcuts are whatever is in the folder.",
          },
          {
            text: "Choose a Category: None, Home, Work, Client A, or Other for your own name. Categories group your screens in the switcher and the tray menu.",
          },
          {
            text: "Click Save screen. Your new screen is ready.",
            image: img("add-screen-quick.png", "The Add screen window with Name, Folder, Windows desktop icons, Category and Advanced settings"),
          },
        ],
      },
      { type: "h3", text: "Advanced settings" },
      {
        type: "p",
        text: "Most screens need nothing more. When you want more control, click Show next to Advanced settings. New tabs appear on the left: Background, Desktop icons, System, Apps and schedule, and Security. On the General tab you can also choose a card colour and make this the Primary screen. To change a screen later, right-click its card in the switcher and choose Edit. You then see all settings on one page.",
      },
      {
        type: "figure",
        image: img("add-screen-advanced.png", "The Add screen window with the advanced options shown: Primary screen and card colour"),
      },
      { type: "h3", text: "Background" },
      {
        type: "steps",
        steps: [
          {
            text: "Open the Background tab.",
          },
          {
            text: "Choose Keep current, Picture, Solid colour or Slideshow.",
            detail:
              "With a picture, you can use your own file or one of the Windows wallpapers. With a slideshow, you choose a folder, how often the picture changes and whether to shuffle. Keep current leaves the wallpaper as it is.",
            image: img("background.png", "The Background tab with Keep current, Picture, Solid colour and Slideshow"),
          },
        ],
      },
      { type: "h3", text: "Desktop icons" },
      {
        type: "steps",
        steps: [
          { text: "Open the Desktop icons tab." },
          {
            text: "Choose which Windows icons to show, pick an Icon size (Small, Medium or Large), and decide whether to show desktop icons at all.",
            detail: "Turn desktop icons off for a clean look, for example when you present to a client.",
            image: img("screen-icons.png", "The Desktop icons tab with the Windows icons, the icon size and the show desktop icons switch"),
          },
        ],
      },
      { type: "h3", text: "System: dark mode, screen saver, printer" },
      {
        type: "steps",
        steps: [
          { text: "Open the System tab." },
          {
            text: "Set the Windows mode (Keep current, Light or Dark), a Screen saver with its waiting time, and a Default printer.",
            detail:
              "Each screen can have its own settings. They are applied every time you switch to the screen. Setting a default printer turns off the Windows option Let Windows manage my default printer.",
            image: img("system.png", "The System tab with Windows mode, Screen saver and Default printer"),
          },
        ],
      },
      { type: "h3", text: "Apps and schedule", plan: "Standard" },
      {
        type: "steps",
        steps: [
          { text: "Open the Apps and schedule tab." },
          {
            text: "Under Open with this screen, add programs, files, folders or web pages. They open when you switch to the screen.",
            detail:
              "You can choose to open them on every switch, only on the first switch of the day, or only when the schedule switches. A program that is already running is not started twice.",
          },
          {
            text: "Under Switch to this screen automatically, add the days and the time.",
            detail: "For example: Monday to Saturday at 09:00. You can add as many times as you like.",
            image: img("apps-schedule.png", "The Apps and schedule tab with programs to open and a schedule"),
          },
        ],
      },
      { type: "h3", text: "Rename, remove and reorder" },
      {
        type: "list",
        items: [
          "To rename a screen, select its card in the switcher and press F2.",
          "To edit or remove a screen, right-click its card.",
          "Removing a screen only removes the card. The folder and all its files stay exactly where they are. The app asks you to confirm first.",
        ],
      },
    ],
  },

  /* 5 ------------------------------------------------------------------------------------------------------- */
  {
    id: "privacy-safety",
    title: "Privacy and safety",
    summary: "Keep private screens private, and get back to normal Windows at any time.",
    blocks: [
      {
        type: "p",
        text: "Privacy settings are on the Security tab of a screen. Open the switcher, right-click a card, choose Edit, and open Security.",
      },
      {
        type: "figure",
        image: img("security.png", "The Security tab with Private to, PIN lock and Encrypt the files (EFS)"),
      },
      { type: "h3", text: "Private folder" },
      {
        type: "p",
        text: "Private to your Windows user is on by default. Other Windows users of this PC cannot open the folder, on any drive. Only the folder's permissions change. No file is moved.",
      },
      {
        type: "callout",
        kind: "note",
        text: "A folder on a FAT32 or exFAT drive, or on a network drive, cannot be protected this way. The app warns you.",
      },
      { type: "h3", text: "PIN lock" },
      {
        type: "steps",
        steps: [
          { text: "On the Security tab, click Set PIN." },
          { text: "Type a PIN, type it again to confirm, and save the screen." },
        ],
      },
      {
        type: "p",
        text: "The app now asks for the PIN before you switch to the screen, change it, or e-mail it. After 5 wrong tries it locks you out for a while. A PIN is not possible for the Primary screen. A screen with a PIN is not searched when you search all screens.",
      },
      {
        type: "callout",
        kind: "warning",
        text: "Remember your PIN. PINs are not stored in a backup file, so set them again after you restore on a new PC.",
      },
      { type: "h3", text: "Encryption (EFS)", plan: "Standard" },
      {
        type: "p",
        text: "Switch on Encrypt the files (EFS) to let Windows encrypt the files of the screen with your own Windows account key. Other Windows users, administrators and anyone who takes the disk cannot read them. This needs Windows Pro, Enterprise or Education and an NTFS drive. It does not work on Windows Home.",
      },
      { type: "h3", text: "Go back to the normal Windows desktop" },
      {
        type: "p",
        text: "You can always bring back your original Windows desktop. Your files are never touched.",
      },
      {
        type: "list",
        items: [
          "Right-click the tray icon and choose Restore Windows default desktop.",
          "Or open the Start menu and click Restore Windows default desktop.",
          "Or open Settings, Troubleshoot, and click Restore.",
        ],
      },
      { type: "h3", text: "Several people on one PC" },
      {
        type: "p",
        text: "Everything is kept for each Windows user: screens, Primary screen, settings, chat name and history. One user cannot see or open the screens of another. Each person installs the app from their own Windows account.",
      },
      { type: "h3", text: "What the app sends over the internet" },
      {
        type: "p",
        text: "Almost nothing. The app may contact techvantalabs.com to check the date and the day your trial started, using an anonymous code of your PC. No name, e-mail address, files or screen names are sent. Everything else works offline. You can read the full text under Settings, About, Licence agreement and privacy notice.",
      },
    ],
  },

  /* 6 ------------------------------------------------------------------------------------------------------- */
  {
    id: "work-smarter",
    title: "Work smarter",
    summary: "Notes, to-dos, search, time report, screenshots, recording and e-mail.",
    blocks: [
      { type: "h3", text: "Notes and to-dos", plan: "Basic" },
      {
        type: "p",
        text: "Every screen has its own to-do list and its own sticky notes. Open them from the tray menu (Notes), from the quick panel (Notes), or from the card of a screen.",
      },
      {
        type: "steps",
        steps: [
          {
            text: "Type a to-do in the box at the top and press Enter.",
            detail:
              "You can write it in plain words. For example, type Call Ravi tomorrow 5pm !high. The app reads the day, the time and the priority, and shows a preview before it adds the to-do. The words today, tomorrow, a time like 5pm, and !low, !medium or !high work at the start or the end.",
            image: img("notes.png", "The Notes and to-dos window of the Office screen with a to-do opened for details"),
          },
          {
            text: "Click a to-do to set a priority, a due date and time, a reminder, sub-tasks and a note.",
            detail:
              "At the due time a small reminder pops up. If you miss it, the to-do stays in the Overdue list, in red, until you finish it.",
          },
          {
            text: "Use the filters All, Today, Upcoming, Overdue and Done to see what you need.",
            detail: "Finished to-dos fold into Done. If you delete one by mistake, click Undo. Drag a to-do to change its order.",
          },
        ],
      },
      {
        type: "steps",
        steps: [
          {
            text: "Press Ctrl+Alt+N anywhere in Windows to add a note or to-do quickly.",
            detail: "Choose the screen it belongs to, and click Add as to-do or Add as sticky note.",
            image: img("quick-note.png", "The Quick note window with Save in screen, Add as sticky note and Add as to-do"),
          },
        ],
      },
      { type: "h3", text: "Sticky notes", plan: "Basic" },
      {
        type: "steps",
        steps: [
          { text: "Open the Sticky notes tab and click New note." },
          {
            text: "Write your note. It floats on your desktop like a paper note.",
            detail:
              "Choose one of six colours. Use bold, italic and bullet lines. Type [ ] to add a tick-box and click it to tick it. Notes save while you type.",
            image: img("sticky-note.png", "A yellow sticky note with a heading and a checklist"),
          },
          {
            text: "Use the buttons at the top of the note to pin it on top of other windows, fold it down to its title, or close it.",
            detail: "A sticky note belongs to its screen. It shows when that screen is active and hides when you switch away. Tick Show on all screens for a note you always need.",
            image: img("notes-stickies.png", "The Sticky notes tab with four coloured notes"),
          },
        ],
      },
      { type: "h3", text: "Search all screens", plan: "Standard" },
      {
        type: "steps",
        steps: [
          { text: "Press Ctrl+Alt+F, or click Search in the quick panel." },
          {
            text: "Type part of a file or folder name. Every word you type must match.",
            detail: "Press Enter to open the file. Press Ctrl+Enter to show it in its folder. Press Shift+Enter to switch to the screen it is in. Press Esc to close.",
            image: img("search.png", "The search window with results from different screens"),
          },
        ],
      },
      {
        type: "callout",
        kind: "note",
        text: "Screens locked with a PIN are not searched. The window tells you how many were skipped.",
      },
      { type: "h3", text: "Time report", plan: "Standard" },
      {
        type: "steps",
        steps: [
          { text: "Right-click the tray icon and choose Time Report." },
          {
            text: "Choose a period at the top right: today, yesterday, this week, last week, this month or last month.",
            detail:
              "The bars show how long you spent on each screen, and a list shows each day. Time counts only while you are active: not while the PC is locked, asleep or idle for more than 5 minutes. Click Export to Excel to save the report. The time is kept only on your PC.",
            image: img("time-report.png", "The Time report window with bars for each screen and a list of days"),
          },
        ],
      },
      {
        type: "callout",
        kind: "tip",
        text: "You can switch time counting off in Settings, General, Count time per screen.",
      },
      { type: "h3", text: "Screenshots and clipboard", plan: "Standard" },
      {
        type: "steps",
        steps: [
          { text: "Press Ctrl+Alt+S. Drag a rectangle over the part of the display you want. A single click takes the whole display." },
          {
            text: "In the Save screenshot window, choose the screen to save it in, check the file name, and click Save.",
            detail: "Leave Also copy to the clipboard ticked if you want to paste the picture somewhere. A file that already exists is never replaced. A number such as (2) is added to the name.",
            image: img("screenshot-save.png", "The Save screenshot window with a preview, the screen to save in and the file name"),
          },
          {
            text: "To save something you copied, open the quick panel and click Clipboard.",
            detail: "A copied picture is saved as a PNG file, copied text as a TXT file, and copied files or folders are copied into the screen.",
          },
        ],
      },
      { type: "h3", text: "Screen recording", plan: "Pro" },
      {
        type: "steps",
        steps: [
          { text: "Press Ctrl+Alt+R, or click Record in the quick panel." },
          {
            text: "Wait for the 3, 2, 1 countdown. Recording starts.",
            detail:
              "The app records the display under the mouse into an MP4 video, with the mouse pointer. There is no sound in this version. A small bar shows the time and a Stop button. The bar is not in the video.",
          },
          { text: "Press Ctrl+Alt+R again, or click Stop. Then choose the screen and a name, or discard the video." },
        ],
      },
      { type: "h3", text: "E-mail a screen as a ZIP", plan: "Pro" },
      {
        type: "steps",
        steps: [
          { text: "Press Ctrl+Alt+M, or right-click a card and choose Email as ZIP." },
          {
            text: "Untick anything you do not want to send. Click Create e-mail.",
            detail:
              "The app packs the ticked files into one ZIP and opens a new e-mail in your default mail program with the ZIP attached. The ZIP is made in a temporary folder, so your screen is not changed. The app warns you when the ZIP is larger than 20 MB.",
            image: img("email-popup.png", "The Email as ZIP window with a tree of files and folders with tick-boxes"),
          },
        ],
      },
    ],
  },

  /* 7 ------------------------------------------------------------------------------------------------------- */
  {
    id: "share-network",
    title: "Share on your network",
    summary: "Send files to another PC and chat in your office. No internet needed.",
    blocks: [
      { type: "p", text: "Sending files and IP Chat are in the Pro plan. They work between PCs on the same Wi-Fi or office network. Messages and files go straight from PC to PC, protected with encryption. There is no account and no server." },
      { type: "h3", text: "Before you start" },
      {
        type: "steps",
        steps: [
          { text: "Make sure both PCs have Personal Desktop Screen and are on the same Wi-Fi or cable network." },
          {
            text: "On the PC that will receive, open Settings, IP Chat and sharing, and turn on Allow chat and receiving files from PCs on this network. Click Save.",
            detail: "It is off by default, because it opens a network port. Windows may ask if the app can use the network. Allow it on private networks.",
            image: img("ip-chat-settings.png", "Settings, IP Chat and sharing page with the switch to allow chat and receiving files"),
          },
        ],
      },
      { type: "h3", text: "Send files to another PC", plan: "Pro" },
      {
        type: "steps",
        steps: [
          { text: "Right-click the tray icon, choose Share, then Send to PC. You can also right-click a screen card." },
          {
            text: "Tick the files and folders to send, then click Next, choose PC.",
            detail: "You can search by name. The files are copied. Nothing on your PC is changed.",
            image: img("file-search.png", "The window to pick files to send to another PC"),
          },
          {
            text: "Choose the PC from the list. If it is not listed, type its IP address and click Find.",
            image: img("send-to-pc-choose.png", "The list of PCs on the network, with a box for an IP address"),
          },
          {
            text: "Click Send. A 6-digit confirmation code appears.",
            detail: "The other PC shows the same code. Check that both codes are the same. The files are sent once the other person accepts.",
            image: img("send-to-pc.png", "The Send window with a 6-digit confirmation code and a progress bar"),
          },
        ],
      },
      { type: "h3", text: "Receive files", plan: "Pro" },
      {
        type: "steps",
        steps: [
          {
            text: "A window Incoming files appears. It shows who is sending and how many files.",
            detail: "Check that the confirmation code is the same as on the other PC. If it is not, click Decline.",
            image: img("receive-files.png", "The Incoming files window with the code, the screen to save into and the list of files"),
          },
          {
            text: "Choose the screen to save into. You can change the folder name and rename any file.",
            detail:
              "By default the files go into a new folder named From, the PC name and the date. Nothing is ever replaced. If a name already exists, a number such as (2) is added.",
          },
          { text: "Click Accept." },
        ],
      },
      { type: "h3", text: "IP Chat", plan: "Pro" },
      {
        type: "steps",
        steps: [
          { text: "Click IP Chat in the tray menu or the quick panel." },
          {
            text: "Pick a person from the list on the left and type your message at the bottom.",
            detail:
              "The list shows the person's name, computer name, IP address, the screen that is active there, who is online and unread messages. You can send files or whole folders from the chat. Click Add by IP address for a PC that is not listed. Messages are encrypted. The history is kept only on your PC.",
            image: img("ip-chat.png", "The IP Chat window with a list of people and a conversation"),
          },
        ],
      },
    ],
  },

  /* 8 ------------------------------------------------------------------------------------------------------- */
  {
    id: "settings",
    title: "Settings",
    summary: "Language, shortcuts, troubleshooting, backup and more.",
    blocks: [
      {
        type: "p",
        text: "Open Settings from the tray menu, or from the quick panel. The pages are on the left. Click Save when you finish.",
      },
      { type: "h3", text: "General" },
      {
        type: "steps",
        steps: [
          {
            text: "Language. Choose Automatic, English or Hindi. The whole app, including menus and messages, is also available in Hindi.",
            detail: "Logs stay in English. The product name stays in English letters.",
            image: img("general-settings.png", "Settings, General page with Language, Start with Windows, Quick panel and other switches"),
          },
          {
            text: "Start with Windows. The app opens when you sign in and makes sure your Primary screen is active.",
          },
          { text: "Quick panel. Switch it on or off and choose the left or right edge." },
          {
            text: "Own shortcuts on each screen (Standard plan). Shortcuts that programs install for all users then appear only on the Default screen.",
            callout: warn("Windows asks once for administrator permission when you turn this on. It is the only place where the app asks for it. It is off by default."),
          },
          { text: "Count time per screen. Switch the time report on or off." },
          {
            text: "Restart Explorer if a switch does not show. Keep it on. It is used only when Windows does not show the new screen by itself.",
          },
        ],
      },
      { type: "h3", text: "Keyboard shortcuts" },
      {
        type: "p",
        text: "To change a shortcut, click its box and press the new keys. A shortcut needs Ctrl, Alt, Shift or the Windows key. Click Reset to defaults to go back. These are the keys the app starts with:",
      },
      {
        type: "table",
        caption: "Default keyboard shortcuts",
        head: ["What it does", "Keys"],
        rows: [
          ["Open the switcher", "Ctrl+Alt+D"],
          ["Next screen", "Win+Alt+Right"],
          ["Previous screen", "Win+Alt+Left"],
          ["Search all screens", "Ctrl+Alt+F"],
          ["Screenshot", "Ctrl+Alt+S"],
          ["Start or stop screen recording", "Ctrl+Alt+R"],
          ["Quick note or to-do", "Ctrl+Alt+N"],
          ["E-mail a screen as ZIP", "Ctrl+Alt+M"],
          ["In the switcher: choose a screen", "Arrow keys and Enter, or 1 to 9"],
        ],
      },
      { type: "h3", text: "IP Chat and sharing" },
      {
        type: "p",
        text: "Turn IP Chat and receiving files on or off. Under Email as ZIP you can choose to include shortcuts in the ZIP. This is off by default. See chapter 7.",
      },
      { type: "h3", text: "Troubleshoot" },
      {
        type: "steps",
        steps: [
          {
            text: "Open the Troubleshoot page.",
            detail:
              "Log files and Settings folder open the folders in Explorer. Send logs to support opens a new e-mail to TechVanta with a ZIP of the last 7 days of logs and a short summary of your PC. Restore puts back your Windows default desktop.",
            image: img("troubleshoot.png", "Settings, Troubleshoot page with Log files, Settings folder, Send logs to support and Restore Windows default desktop"),
          },
        ],
      },
      { type: "h3", text: "Backup and restore", plan: "Standard" },
      {
        type: "steps",
        steps: [
          {
            text: "To save a backup, open Settings, Backup and restore, and click Save under Save a backup. Choose a place for the file.",
            detail: "The backup is one file with the ending .mdmbackup. It holds the settings of every screen, the wallpapers, notes and to-dos. Your files and folders are not inside it, so keep them safe in your normal way.",
            image: img("backup-restore.png", "Settings, Backup and restore page with Save a backup and Restore from a backup"),
          },
          {
            text: "To restore, for example on a new PC, click Restore under Restore from a backup.",
            detail: "Choose the backup file. For each screen, pick its folder on this PC. You can choose an existing folder, a new private folder or any other folder. You can also restore the general settings. PINs and encryption are not carried over.",
          },
        ],
      },
      { type: "h3", text: "Licence and About" },
      {
        type: "p",
        text: "The Licence page shows your trial or licence and your machine code (see chapter 9). The About page shows the version of the app and the licence agreement and privacy notice.",
      },
      {
        type: "figure",
        image: img("about.png", "Settings, About page with the version and the licence agreement and privacy notice"),
      },
    ],
  },

  /* 9 ------------------------------------------------------------------------------------------------------- */
  {
    id: "plans-licence",
    title: "Plans and licence",
    summary: "The free trial, the three plans, buying, and entering your key.",
    blocks: [
      { type: "h3", text: "The 7-day free trial" },
      {
        type: "p",
        text: "When you start the app for the first time, you get a free trial of 7 days for that PC. During the trial every Pro feature is on and you can make as many screens as you like. The licence window shows how many days are left.",
      },
      { type: "h3", text: "The three plans" },
      {
        type: "p",
        text: "A licence is bought for one PC. Every licence includes 1 screen, and you can add more screens at any time. The plan decides which features are on.",
      },
      { type: "planTable" },
      {
        type: "callout",
        kind: "note",
        text: `${licencePolicy.tax} Current prices are shown on the licence store, which is where you buy.`,
      },
      { type: "h3", text: "Find your machine code" },
      {
        type: "steps",
        steps: [
          { text: "Open Settings and click Licence." },
          {
            text: "Find Machine code of this PC and click Copy.",
            detail: "The licence key is made for this one PC. During the trial, the Activate window also shows the machine code, with a Copy button and an E-mail code button.",
            image: img("licence-settings.png", "Settings, Licence page showing the days left in the trial and the machine code with a Copy button"),
          },
        ],
      },
      { type: "h3", text: "Buy a licence" },
      {
        type: "steps",
        steps: [
          { text: "Open https://multidesk.techvantalabs.com/shop in your browser." },
          { text: "Choose the plan, the number of PCs and any extra screens. Tell the store if you buy as an individual or for an organisation." },
          { text: "Paste your machine code." },
          {
            text: "Pay online with UPI, card or net banking.",
            detail: "After payment you get your licence key on the screen and by e-mail, and a GST invoice by e-mail.",
          },
        ],
      },
      { type: "h3", text: "Enter your licence key" },
      {
        type: "steps",
        steps: [
          { text: "Open the app. Click Settings, Licence, and then Enter licence key. During the trial you can also use the Activate window." },
          {
            text: "Paste the key in the box under Licence key. It starts with PDS2 or MDM1. Click Activate.",
            image: img("licence-trial.png", "The Activate Personal Desktop Screen window with the machine code and a box for the licence key"),
          },
          {
            text: "The window now says Personal Desktop Screen is activated. It shows your plan, your category, how many screens you have used, and which features are on.",
            detail:
              "A lock marks a feature of a higher plan. A button, Upgrade or add screens, appears only when there is something more to buy. Use Enter a different key if you receive a new key.",
            image: img("licence-standard.png", "The licence window after activation showing the Standard plan, the screens used and the features"),
          },
        ],
      },
      { type: "h3", text: "If a licence allows fewer screens than you have" },
      {
        type: "p",
        text: "Your licence includes a number of screens. If you have made more than that, the extra screens are locked. Nothing is deleted or moved. A locked screen shows a lock in the switcher, and you can still open its folder in Explorer.",
      },
      {
        type: "figure",
        image: img("switcher-locked.png", "The switcher with locked screens showing a lock"),
      },
      {
        type: "steps",
        steps: [
          {
            text: "Click Choose active screens (in the licence window, the tray menu or a locked screen's message).",
            image: img("upgrade-screen-locked.png", "A message that a screen is locked, with Open folder and Choose active screens"),
          },
          {
            text: "Tick the screens that should stay active, up to the number your licence allows. Click Save.",
            detail: "The Primary screen is always active. A higher licence unlocks the rest.",
            image: img("choose-active-screens.png", "The Choose active screens window"),
          },
          {
            text: "To make more screens, click Upgrade on the store to buy more screens.",
            image: img("upgrade-screen-limit.png", "A message that the screen limit is reached, with an Upgrade on the store button"),
          },
        ],
      },
      { type: "h3", text: "Locked features and Upgrade" },
      {
        type: "p",
        text: "A feature that is not in your plan stays visible with a lock. When you open it, the app tells you which plan has it. Anything you made earlier is kept. The Keyboard shortcuts page also shows a lock and an Upgrade link next to such features.",
      },
      {
        type: "figure",
        image: img("upgrade-feature.png", "A message that Screen recording is in the Pro plan, with an Upgrade on the store button"),
      },
      {
        type: "figure",
        image: img("shortcuts-locks.png", "The Keyboard shortcuts page with a lock and an Upgrade link beside Pro features. The keys shown are examples."),
        caption: "The keys in this picture are examples. Your keys may differ. See chapter 8 for the defaults.",
      },
      { type: "h3", text: "Upgrade or add screens later" },
      {
        type: "p",
        text: "You can move to a higher plan, or add screens, at any time. Click Upgrade or add screens in the licence window, or sign in to your account on the licence store. You pay the difference at current prices and get a new key for the same PC. A plan cannot be lowered later and there is no refund.",
      },
      { type: "h3", text: "When the trial ends" },
      {
        type: "p",
        text: "After 7 days, the app asks for a licence key. Your screens and files stay safe. Until you activate, only these remain: the licence window, Restore Windows default desktop, and Exit. Enter your key and everything works again.",
      },
      {
        type: "figure",
        image: img("licence-expired.png", "The Activate window saying the 7-day free trial has ended and asking for a licence key"),
      },
      { type: "h3", text: "Good to know" },
      {
        type: "list",
        items: [
          licencePolicy.updates,
          licencePolicy.hardware,
          "Licences are non-refundable and non-transferable. The 7-day trial lets you test before you buy.",
          "Keys bought before the plans (they start with MDM1) keep working as full licences with every feature and unlimited screens.",
          "New keys, which start with PDS2, need version 2.0.0 or later.",
        ],
      },
    ],
  },

  /* 10 ------------------------------------------------------------------------------------------------------ */
  {
    id: "troubleshooting",
    title: "Troubleshooting and FAQ",
    summary: "Answers to the questions we hear most often.",
    blocks: [
      {
        type: "faq",
        items: [
          {
            q: "Windows says Windows protected your PC.",
            a: "The installer is not digitally signed yet, so SmartScreen warns. If you downloaded it from techvantalabs.com, click More info and then Run anyway. See chapter 2.",
          },
          {
            q: "My licence key does not work.",
            a: "Check these things one by one. 1) The key was made for the machine code of this PC. A key made for another PC does not work here. 2) Copy the whole key, with no spaces before or after. 3) A new key (it starts with PDS2) needs version 2.0.0 or later. Update the app first. 4) The date and time of Windows must be right. Set Time automatically in Windows Settings. If it still fails, write to us with your machine code and the key.",
          },
          {
            q: "I bought a new PC, or the motherboard was replaced. Can I use my old key?",
            a: "No. A licence belongs to the hardware of one PC. A new PC or a replaced motherboard needs a new licence.",
          },
          {
            q: "I reinstalled Windows on the same PC. Do I need a new key?",
            a: "No. The machine code comes from the PC's hardware, so a Windows reinstall on the same PC keeps the same key. Install the app again and enter your key. Keys bought before version 1.14 can be exchanged once, free of charge. Write to us for this.",
          },
          {
            q: "My trial has ended. Are my files gone?",
            a: "No. Your screens and files are safe. Enter a licence key to continue. Until then you can still use Restore Windows default desktop.",
          },
          {
            q: "A screen has a lock and I cannot switch to it.",
            a: "Your licence allows fewer screens than you have. Click Choose active screens to pick which ones stay active, or add more screens on the licence store. Nothing is deleted.",
          },
          {
            q: "The screen did not change after I switched.",
            a: "Open Settings, General, and make sure Restart Explorer if a switch does not show is on. If the desktop still looks wrong, choose Restore Windows default desktop from the tray menu and then switch again.",
          },
          {
            q: "My icons move around after a switch.",
            a: "Right-click the Windows desktop, choose View, and turn off Auto arrange icons.",
          },
          {
            q: "Ctrl+Alt+D does not open the switcher.",
            a: "Another program may be using that key. The app then tries Win+Shift+D. You can set your own key in Settings, Keyboard shortcuts.",
          },
          {
            q: "Sending files or IP Chat does not find the other PC.",
            a: "Check these things. 1) Both PCs run Personal Desktop Screen with the Pro plan or the trial. 2) Both are on the same network. A guest Wi-Fi, a VPN or a different Wi-Fi often keeps PCs apart. 3) On the receiving PC, Allow chat and receiving files from PCs on this network is on. 4) Windows Firewall may block the app. When Windows asks, allow it on private networks. 5) If the PC is still not listed, type its IP address and click Find.",
          },
          {
            q: "The confirmation codes are different.",
            a: "Do not send or accept. Click Cancel or Decline and start again. Different codes mean the connection did not go straight to the PC you chose.",
          },
          {
            q: "Encrypt the files (EFS) does not work.",
            a: "EFS needs Windows Pro, Enterprise or Education and an NTFS drive. It is not in Windows Home.",
          },
          {
            q: "Where are my files after I uninstall?",
            a: "In the same folders as before. The uninstaller restores your original Windows Desktop folder and wallpaper and never deletes your screen folders.",
          },
          {
            q: "Can I use it in Hindi?",
            a: "Yes. Open Settings, General, Language, and choose Hindi.",
          },
          {
            q: "Is there a version for Mac?",
            a: "Not yet. We are thinking about one. You can leave your e-mail on the product page and we will write to you when it is ready.",
          },
          {
            q: "How do I send my logs to support?",
            a: "Open Settings, Troubleshoot, and click Send logs to support. A new e-mail opens with a ZIP of the last 7 days of logs and a short summary of your PC. Check it, and send it.",
          },
        ],
      },
    ],
  },

  /* 11 ------------------------------------------------------------------------------------------------------ */
  {
    id: "support",
    title: "Support and contact",
    summary: "How to reach us, how fast we reply, and who to write to if you are not happy.",
    blocks: [
      {
        type: "table",
        caption: "How to contact TechVanta Labs",
        head: ["Contact", "Details"],
        rows: [
          ["E-mail", grievanceOfficer.email],
          ["Phone", grievanceOfficer.phone],
          ["Address", `${grievanceOfficer.company}, ${grievanceOfficer.address}`],
          ["Support hours", "Monday to Saturday, 10:00–18:00 IST, except public holidays"],
        ],
      },
      { type: "h3", text: "How fast we reply" },
      {
        type: "list",
        items: [licencePolicy.support],
      },
      { type: "h3", text: "Before you write" },
      {
        type: "list",
        items: [
          "Tell us your version (Settings, About) and your machine code (Settings, Licence).",
          "Say what you did, what you expected and what happened instead.",
          "If you can, use Settings, Troubleshoot, Send logs to support, and send the e-mail it opens.",
        ],
      },
      { type: "h3", text: "Free updates" },
      { type: "p", text: licencePolicy.updates },
      { type: "h3", text: "Prices and tax" },
      { type: "p", text: licencePolicy.tax },
      { type: "h3", text: "Grievance Officer" },
      {
        type: "p",
        text: "If you have a complaint about the Services, write to our Grievance Officer:",
      },
      { type: "grievance" },
      { type: "h3", text: "More information" },
      {
        type: "list",
        items: [
          "Terms and Conditions: https://techvantalabs.com/terms-and-conditions",
          "Privacy Policy: https://techvantalabs.com/privacy-policy",
          "Cancellation and Refund Policy: https://techvantalabs.com/cancellation-refund-policy",
          "Licence store: https://multidesk.techvantalabs.com/shop",
        ],
      },
    ],
  },
];
