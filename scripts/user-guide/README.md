# User guide tools

The user guide lives in three places that are all built from one data file.

| What | Where |
|---|---|
| Content (chapters, steps, picture names) | `src/data/user-guide.ts` |
| Web page | `/products/personal-desktop-screen/user-guide` (`src/app/products/personal-desktop-screen/user-guide/page.tsx`) |
| A4 print layout, used for the PDF | `/products/personal-desktop-screen/user-guide/print` (not in the sitemap, `noindex`) |
| PDF | `public/products/personal-desktop-screen/Personal-Desktop-Screen-User-Guide.pdf` |

## Rebuild the PDF

```bash
npm run build        # the print page must be in the build
npm run guide:pdf    # starts next on a free port, prints the page with headless Chrome, stops it
```

It prints the file name, size and page count. Set `CHROME_PATH` if Chrome is not found.
To look at the pages (macOS): `swiftc scripts/user-guide/render-pages.swift -o /tmp/render-pages && /tmp/render-pages <pdf> <outDir> 1.2`.

Change the PDF after every change to `src/data/user-guide.ts` and commit both.

## Screenshots

The app pictures are the real 2.0.1 set in `public/products/screens/personal-desktop-screen/v2.0.1/`.
A new app version means a new `v<version>` folder: change `SHOT_BASE` and `GUIDE_VERSION` in `src/data/user-guide.ts`.

Installer pictures (`.../v2.0.1/installer/*.png`) are the real Inno Setup wizard of
`PersonalDesktopScreenSetup-2.0.1-x64.exe`, run under Wine on a throw-away prefix with a made-up Windows user name.
Tools are in `installer-capture/`:

1. `Drv.csproj` + `Program.cs`: a small Windows program (publish for win-x64, self-contained) that starts the installer under Wine, finds the wizard window, ticks the licence box, clicks Next / Install / Finish and pauses on every page.
2. `cap.sh` + `wins.swift`: on the Mac, take a screenshot of the Wine window during each pause (`screencapture -l <window id>`).
3. Crop the Mac title bar (66 px at 2x) and the last 2 px, flatten the transparent corners on white.

Pictures still to be taken on a real Windows PC (the guide shows a "Picture to be added" note for them):
`windows-smartscreen` (the blue "Windows protected your PC" window with More info and Run anyway),
`welcome-window` (first start), `tray-icon` (the icon near the clock).
Give a step an `image` instead of `missingShot` in `src/data/user-guide.ts` when a file is added.
