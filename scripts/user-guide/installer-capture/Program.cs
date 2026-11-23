// Drives the real Inno Setup wizard under Wine and saves a PNG of every wizard page.
// Usage: Drv.exe <setup.exe> <outDir> [extra setup args...]
using System.Diagnostics;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;
using System.Text;

static class P
{
    delegate bool EnumProc(IntPtr h, IntPtr l);
    [DllImport("user32.dll")] static extern bool EnumWindows(EnumProc p, IntPtr l);
    [DllImport("user32.dll")] static extern bool EnumChildWindows(IntPtr h, EnumProc p, IntPtr l);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr h);
    [DllImport("user32.dll")] static extern bool IsWindowEnabled(IntPtr h);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetClassName(IntPtr h, StringBuilder s, int n);
    [DllImport("user32.dll", CharSet = CharSet.Unicode)] static extern int GetWindowText(IntPtr h, StringBuilder s, int n);
    [DllImport("user32.dll")] static extern IntPtr SendMessage(IntPtr h, int m, IntPtr w, IntPtr l);
    [DllImport("user32.dll")] static extern bool PrintWindow(IntPtr h, IntPtr dc, uint flags);
    [DllImport("user32.dll")] static extern bool GetWindowRect(IntPtr h, out RECT r);
    [DllImport("user32.dll")] static extern bool SetForegroundWindow(IntPtr h);
    [StructLayout(LayoutKind.Sequential)] struct RECT { public int L, T, R, B; }
    const int BM_CLICK = 0xF5, BM_GETCHECK = 0xF0;

    static string Cls(IntPtr h) { var s = new StringBuilder(256); GetClassName(h, s, 256); return s.ToString(); }
    static string Txt(IntPtr h) { var s = new StringBuilder(1024); GetWindowText(h, s, 1024); return s.ToString(); }

    static List<IntPtr> Top()
    {
        var l = new List<IntPtr>();
        EnumWindows((h, _) => { if (IsWindowVisible(h)) l.Add(h); return true; }, IntPtr.Zero);
        return l;
    }
    static List<IntPtr> Kids(IntPtr w)
    {
        var l = new List<IntPtr>();
        EnumChildWindows(w, (h, _) => { if (IsWindowVisible(h)) l.Add(h); return true; }, IntPtr.Zero);
        return l;
    }
    static IntPtr Button(IntPtr w, string start)
    {
        foreach (var k in Kids(w))
            if (Cls(k).Contains("Button") && Txt(k).Replace("&", "").StartsWith(start, StringComparison.OrdinalIgnoreCase) && IsWindowEnabled(k)) return k;
        return IntPtr.Zero;
    }

    static void Save(IntPtr w, string path)
    {
        GetWindowRect(w, out var r);
        int W = r.R - r.L, H = r.B - r.T;
        using var bmp = new Bitmap(W, H);
        using (var g = Graphics.FromImage(bmp))
        {
            SetForegroundWindow(w);
            Thread.Sleep(300);
            g.CopyFromScreen(r.L, r.T, 0, 0, new Size(W, H));
        }
        bmp.Save(path, ImageFormat.Png);
        Console.WriteLine($"saved {path} {W}x{H}");
    }

    static int Main(string[] a)
    {
        var outDir = a[1]; Directory.CreateDirectory(outDir);
        var psi = new ProcessStartInfo(a[0], string.Join(" ", a.Skip(2))) { UseShellExecute = false };
        Process.Start(psi);
        string last = ""; int stable = 0, n = 0, idle = 0;
        bool acted = false;
        for (int tick = 0; tick < 600; tick++)
        {
            Thread.Sleep(500);
            IntPtr wiz = IntPtr.Zero, msg = IntPtr.Zero;
            foreach (var h in Top())
            {
                var c = Cls(h);
                if (tick % 6 == 0) Console.WriteLine("top: " + c + " / " + Txt(h));
                if (c == "TWizardForm") wiz = h;
                else if (c == "TMessageForm" || c == "#32770") msg = h;
            }
            if (msg != IntPtr.Zero)
            {
                Console.WriteLine("message box: " + string.Join(" | ", Kids(msg).Select(Txt).Where(t => t.Length > 0)));
                var y = Button(msg, "Yes"); if (y == IntPtr.Zero) y = Button(msg, "OK");
                if (y != IntPtr.Zero) SendMessage(y, BM_CLICK, IntPtr.Zero, IntPtr.Zero);
                continue;
            }
            if (wiz == IntPtr.Zero) { if (acted && ++idle > 6) break; continue; }
            idle = 0;
            var sig = string.Join("|", Kids(wiz).Select(k => Cls(k) + ":" + Txt(k)));
            if (sig == last) stable++; else { stable = 0; last = sig; }
            if (stable != 2) continue;           // one capture per page, after it settled
            n++;
            Thread.Sleep(3500);                  // the host takes the screenshot of the window during this pause
            Console.WriteLine("page texts: " + string.Join(" | ", Kids(wiz).Select(Txt).Where(t => t.Length > 0)));
            bool prepped = false;
            foreach (var k in Kids(wiz))
            {
                var t = Txt(k).Replace("&", "");
                if (Cls(k).Contains("Radio") && t.Contains("I accept")) { SendMessage(k, BM_CLICK, IntPtr.Zero, IntPtr.Zero); prepped = true; }
                if (Cls(k).Contains("Check") && t.StartsWith("Start Personal"))
                {
                    var st = SendMessage(k, BM_GETCHECK, IntPtr.Zero, IntPtr.Zero);
                    Console.WriteLine("startup checkbox state before: " + st);
                    if (st == IntPtr.Zero) SendMessage(k, BM_CLICK, IntPtr.Zero, IntPtr.Zero);
                    prepped = true;
                }
            }
            foreach (var k in Kids(wiz))
                if (Cls(k).Contains("CheckListBox"))
                {
                    Console.WriteLine("checklist found; sending space");
                    SendMessage(k, 0x100, (IntPtr)0x20, IntPtr.Zero); SendMessage(k, 0x101, (IntPtr)0x20, (IntPtr)unchecked((int)0xC0000001));
                    prepped = true;
                }
            if (prepped) Thread.Sleep(3500);     // second screenshot with the choice made
            foreach (var k in Kids(wiz)) if (Cls(k).Contains("Check") && Txt(k).Replace("&", "").Contains("Launch") && SendMessage(k, BM_GETCHECK, IntPtr.Zero, IntPtr.Zero) != IntPtr.Zero) SendMessage(k, BM_CLICK, IntPtr.Zero, IntPtr.Zero);
            Thread.Sleep(600);
            foreach (var b in new[] { "Next", "Install", "Finish" })
            {
                var btn = Button(wiz, b);
                if (btn != IntPtr.Zero) { acted = true; Console.WriteLine("click " + b); SendMessage(btn, BM_CLICK, IntPtr.Zero, IntPtr.Zero); break; }
            }
        }
        return 0;
    }
}
