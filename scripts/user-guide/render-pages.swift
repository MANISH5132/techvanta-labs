// macOS only: renders every page of a PDF to PNG so the page breaks can be checked by eye.
// Usage: swiftc render-pages.swift -o render-pages && ./render-pages guide.pdf outDir [scale]
import Foundation
import PDFKit
import AppKit

let args = CommandLine.arguments
guard args.count >= 3, let doc = PDFDocument(url: URL(fileURLWithPath: args[1])) else { print("usage: render-pages in.pdf outDir [scale]"); exit(1) }
let scale = args.count > 3 ? CGFloat(Double(args[3]) ?? 1.0) : 1.0
try? FileManager.default.createDirectory(atPath: args[2], withIntermediateDirectories: true)
print("pages: \(doc.pageCount)")
for i in 0..<doc.pageCount {
    guard let page = doc.page(at: i) else { continue }
    let box = page.bounds(for: .mediaBox)
    let size = NSSize(width: box.width * scale, height: box.height * scale)
    let image = page.thumbnail(of: size, for: .mediaBox)
    guard let tiff = image.tiffRepresentation, let rep = NSBitmapImageRep(data: tiff), let png = rep.representation(using: .png, properties: [:]) else { continue }
    try? png.write(to: URL(fileURLWithPath: "\(args[2])/page-\(String(format: "%02d", i + 1)).png"))
}
