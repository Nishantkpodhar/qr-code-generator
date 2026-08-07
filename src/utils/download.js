/**
 * Download / export helpers.
 * Uses html-to-image for high-resolution raster export and
 * native SVG serialization for vector export.
 */
import { toPng, toJpeg } from 'html-to-image'

const DEFAULT_PIXEL_RATIO = 4 // 4x upscale for crisp high-res output

/**
 * Capture a DOM node as a PNG data URL.
 */
export const capturePngDataUrl = async (node, pixelRatio = DEFAULT_PIXEL_RATIO) => {
  return toPng(node, {
    pixelRatio,
    cacheBust: true,
    backgroundColor: '#ffffff',
  })
}

/**
 * Capture a DOM node as a JPEG data URL.
 */
export const captureJpegDataUrl = async (node, pixelRatio = DEFAULT_PIXEL_RATIO) => {
  return toJpeg(node, {
    pixelRatio,
    cacheBust: true,
    quality: 0.95,
    backgroundColor: '#ffffff',
  })
}

/**
 * Serialize an inline SVG node to a data URL.
 */
export const svgToDataUrl = (svgNode) => {
  const serializer = new XMLSerializer()
  const source = serializer.serializeToString(svgNode)
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(source)}`
}

/**
 * Trigger a browser download of a data URL.
 */
export const triggerDownload = (dataUrl, filename) => {
  const link = document.createElement('a')
  link.href = dataUrl
  link.download = filename
  link.rel = 'noopener'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}

/**
 * Build a QR filename from a label + extension.
 */
export const buildFilename = (label, ext) => {
  const safe = (label || 'qrcode').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '') || 'qrcode'
  const timestamp = new Date().toISOString().slice(0, 10)
  return `qrifly-${safe}-${timestamp}.${ext}`
}

/**
 * Print the QR code node in a new window.
 */
export const printNode = (node) => {
  const printWindow = window.open('', '_blank', 'width=600,height=700')
  if (!printWindow) return

  const content = node.outerHTML
  const inlineStyles = Array.from(node.querySelectorAll('*')).map((el) => {
    const style = window.getComputedStyle(el)
    return `${el.tagName}{${Array.from(style).map((prop) => `${prop}:${style.getPropertyValue(prop)};`).join('')}}`
  }).join('\n')

  printWindow.document.write(`
    <!doctype html>
    <html>
      <head>
        <title>Print QR Code</title>
        <style>
          body { display:flex; align-items:center; justify-content:center; min-height:100vh; margin:0; font-family:'Inter',sans-serif; }
          .qr-print-wrapper { padding:24px; border-radius:16px; text-align:center; }
          .qr-print-label { margin-top:16px; font-size:14px; color:#64748b; }
          ${inlineStyles}
        </style>
      </head>
      <body>
        <div class="qr-print-wrapper">${content}</div>
        <script>window.onload = () => { window.print(); }</script>
      </body>
    </html>
  `)
  printWindow.document.close()
  printWindow.focus()
}