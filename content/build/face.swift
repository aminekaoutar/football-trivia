// Finds where a face is in each photo (position only, nobody is identified) and writes a square crop around it.
import Foundation; import Vision; import ImageIO; import CoreGraphics; import UniformTypeIdentifiers
let a=CommandLine.arguments, inD=a[1], outD=a[2], size=Int(a[3])!, zoom=CGFloat(Double(a.count>4 ? a[4] : "2.1")!)
for f in try! FileManager.default.contentsOfDirectory(atPath:inD).sorted() where !f.hasPrefix(".") {
 guard let s=CGImageSourceCreateWithURL(URL(fileURLWithPath:inD+"/"+f) as CFURL,nil),let im=CGImageSourceCreateImageAtIndex(s,0,nil) else {print(f,"unreadable");continue}
 let r=VNDetectFaceRectanglesRequest(); try? VNImageRequestHandler(cgImage:im).perform([r])
 let fs=(r.results ?? []).sorted{$0.boundingBox.width>$1.boundingBox.width}
 guard let b=fs.first?.boundingBox else {print(f,"noface");continue}
 let W=CGFloat(im.width),H=CGFloat(im.height),fw=b.width*W, second=fs.count>1 ? fs[1].boundingBox.width*W : 0
 let side=min(min(W,H),fw*zoom),cx=b.midX*W,cy=(1-b.midY)*H+fw*0.12
 let x=max(0,min(W-side,cx-side/2)),y=max(0,min(H-side,cy-side/2))
 guard let c=im.cropping(to:CGRect(x:x,y:y,width:side,height:side)) else {continue}
 let ctx=CGContext(data:nil,width:size,height:size,bitsPerComponent:8,bytesPerRow:0,space:CGColorSpaceCreateDeviceRGB(),bitmapInfo:CGImageAlphaInfo.noneSkipLast.rawValue)!
 ctx.interpolationQuality = .high; ctx.draw(c,in:CGRect(x:0,y:0,width:size,height:size))
 let d=CGImageDestinationCreateWithURL(URL(fileURLWithPath:outD+"/"+(f as NSString).deletingPathExtension+".jpg") as CFURL,UTType.jpeg.identifier as CFString,1,nil)!
 CGImageDestinationAddImage(d,ctx.makeImage()!,[kCGImageDestinationLossyCompressionQuality:0.62] as CFDictionary); CGImageDestinationFinalize(d)
 print(f,"ok",Int(fw),second>fw*0.6 ? "two":"one",im.width,im.height)
}
