import Cocoa
let l = CGWindowListCopyWindowInfo([.optionOnScreenOnly], kCGNullWindowID) as! [[String:Any]]
for w in l { let o = w[kCGWindowOwnerName as String] as? String ?? ""; if o.lowercased().contains("wine") || o.lowercased().contains("setup") { print(w[kCGWindowNumber as String]!, w[kCGWindowOwnerPID as String]!, o, w[kCGWindowName as String] ?? "", w[kCGWindowBounds as String]!) } }
