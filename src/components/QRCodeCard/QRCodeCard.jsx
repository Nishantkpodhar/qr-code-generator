/**
 * QR code preview card with download (PNG/SVG/JPEG), copy, print,
 * share, favorite toggle, and fullscreen preview.
 */
import { useRef, useState } from 'react'
import QRCode from 'react-qr-code'
import toast from 'react-hot-toast'
import { FaDownload, FaCopy, FaPrint, FaShareAlt, FaExpand, FaHeart, FaRegHeart, FaTimes } from 'react-icons/fa'
import Loader from '../Loader/Loader'
import {
  capturePngDataUrl,
  captureJpegDataUrl,
  svgToDataUrl,
  triggerDownload,
  buildFilename,
  printNode,
} from '../../utils/download'
import { truncate } from '../../utils/formatters'
import './QRCodeCard.css'

const QRCodeCard = ({
  payload,
  label,
  typeId,
  options,
  isGenerating,
  isFavorite,
  onToggleFavorite,
}) => {
  const qrRef = useRef(null)
  const [isExporting, setIsExporting] = useState(null) // 'png' | 'jpeg' | 'svg'
  const [isFullscreen, setIsFullscreen] = useState(false)

  if (!payload) {
    return (
      <div className="qr-card qr-card--empty">
        <div className="qr-card__placeholder">
          <span className="qr-card__placeholder-icon" aria-hidden="true">▦</span>
          <p>Your QR code will appear here</p>
          <p className="qr-card__placeholder-sub">Fill in the details and hit Generate</p>
        </div>
      </div>
    )
  }

  const handlePngDownload = async () => {
    if (!qrRef.current) return
    setIsExporting('png')
    try {
      const dataUrl = await capturePngDataUrl(qrRef.current)
      triggerDownload(dataUrl, buildFilename(label, 'png'))
      toast.success('QR code downloaded as PNG')
    } catch {
      toast.error('Failed to download PNG. Please try again.')
    } finally {
      setIsExporting(null)
    }
  }

  const handleJpegDownload = async () => {
    if (!qrRef.current) return
    setIsExporting('jpeg')
    try {
      const dataUrl = await captureJpegDataUrl(qrRef.current)
      triggerDownload(dataUrl, buildFilename(label, 'jpg'))
      toast.success('QR code downloaded as JPEG')
    } catch {
      toast.error('Failed to download JPEG. Please try again.')
    } finally {
      setIsExporting(null)
    }
  }

  const handleSvgDownload = () => {
    const svg = qrRef.current?.querySelector('svg')
    if (!svg) return
    setIsExporting('svg')
    try {
      const dataUrl = svgToDataUrl(svg)
      triggerDownload(dataUrl, buildFilename(label, 'svg'))
      toast.success('QR code downloaded as SVG')
    } catch {
      toast.error('Failed to download SVG. Please try again.')
    } finally {
      setIsExporting(null)
    }
  }

  const handleCopyImage = async () => {
    try {
      if (!qrRef.current) return
      const dataUrl = await capturePngDataUrl(qrRef.current)
      const blob = await (await fetch(dataUrl)).blob()
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })])
      toast.success('QR image copied to clipboard!')
    } catch {
      toast.error('Copy failed. Try downloading instead.')
    }
  }

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(payload)
      toast.success('QR content copied to clipboard!')
    } catch {
      toast.error('Copy failed. Please try again.')
    }
  }

  const handlePrint = () => {
    if (!qrRef.current) return
    try {
      printNode(qrRef.current)
    } catch {
      toast.error('Print failed. Please try again.')
    }
  }

  const handleShare = async () => {
    const dataUrl = await capturePngDataUrl(qrRef.current)
    const blob = await (await fetch(dataUrl)).blob()
    const file = new File([blob], buildFilename(label, 'png'), { type: 'image/png' })

    if (navigator.canShare?.({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title: `QR Code — ${label}`, text: payload })
        toast.success('QR code shared!')
      } catch {
        // user cancelled — no toast
      }
    } else {
      handlePngDownload()
    }
  }

  return (
    <div className="qr-card">
      <div className="qr-card__header">
        <div className="qr-card__meta">
          <span className="qr-card__badge">{typeId.toUpperCase()}</span>
          <span className="qr-card__label" title={label}>
            {truncate(label, 28)}
          </span>
        </div>
        <button
          type="button"
          className={`qr-card__fav${isFavorite ? ' is-active' : ''}`}
          onClick={() => {
            onToggleFavorite({ payload, label, typeId })
            toast.success(isFavorite ? 'Removed from favorites' : 'Added to favorites')
          }}
          aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
          aria-pressed={isFavorite}
        >
          {isFavorite ? <FaHeart /> : <FaRegHeart />}
        </button>
      </div>

      <div
        className={`qr-card__preview${isGenerating ? ' is-loading' : ''}`}
        ref={qrRef}
      >
        {isGenerating ? (
          <Loader label="Generating QR…" />
        ) : (
          <QRCode
            value={payload}
            size={options.size}
            fgColor={options.fgColor}
            bgColor={options.bgColor}
            level={options.level}
            marginSize={options.margin}
            imageSettings={
              options.logo
                ? {
                    src: options.logo,
                    height: Math.max(24, Math.round(options.size * 0.2)),
                    width: Math.max(24, Math.round(options.size * 0.2)),
                    excavate: true,
                  }
                : undefined
            }
            aria-label={`Generated QR code for ${label}`}
          />
        )}
      </div>

      <div className="qr-card__actions">
        <div className="qr-card__action-row">
          <button type="button" className="qr-card__btn" onClick={handlePngDownload} disabled={isExporting === 'png'} aria-label="Download as PNG">
            {isExporting === 'png' ? <Loader size="sm" /> : <FaDownload />}
            <span>PNG</span>
          </button>
          <button type="button" className="qr-card__btn" onClick={handleSvgDownload} disabled={isExporting === 'svg'} aria-label="Download as SVG">
            {isExporting === 'svg' ? <Loader size="sm" /> : <FaDownload />}
            <span>SVG</span>
          </button>
          <button type="button" className="qr-card__btn" onClick={handleJpegDownload} disabled={isExporting === 'jpeg'} aria-label="Download as JPEG">
            {isExporting === 'jpeg' ? <Loader size="sm" /> : <FaDownload />}
            <span>JPEG</span>
          </button>
        </div>
        <div className="qr-card__action-row">
          <button type="button" className="qr-card__btn" onClick={handleCopyLink} aria-label="Copy QR content">
            <FaCopy />
            <span>Copy Link</span>
          </button>
          <button type="button" className="qr-card__btn" onClick={handleCopyImage} aria-label="Copy QR as image">
            <FaCopy />
            <span>Copy Image</span>
          </button>
          <button type="button" className="qr-card__btn" onClick={handlePrint} aria-label="Print QR code">
            <FaPrint />
            <span>Print</span>
          </button>
          <button type="button" className="qr-card__btn" onClick={handleShare} aria-label="Share QR code">
            <FaShareAlt />
            <span>Share</span>
          </button>
          <button type="button" className="qr-card__btn" onClick={() => setIsFullscreen(true)} aria-label="Open fullscreen preview">
            <FaExpand />
            <span>Fullscreen</span>
          </button>
        </div>
      </div>

      {isFullscreen && (
        <div className="qr-card__fullscreen" role="dialog" aria-modal="true" aria-label="Fullscreen QR code preview">
          <div className="qr-card__fullscreen-inner">
            <button
              type="button"
              className="qr-card__fullscreen-close"
              onClick={() => setIsFullscreen(false)}
              aria-label="Close fullscreen preview"
            >
              <FaTimes />
            </button>
            <div className="qr-card__fullscreen-qr">
              <QRCode
                value={payload}
                size={options.size > 300 ? options.size : 320}
                fgColor={options.fgColor}
                bgColor={options.bgColor}
                level={options.level}
                imageSettings={
                  options.logo
                    ? {
                        src: options.logo,
                        height: 64,
                        width: 64,
                        excavate: true,
                      }
                    : undefined
                }
              />
            </div>
            <p className="qr-card__fullscreen-label">{label}</p>
            <button type="button" className="qr-card__fullscreen-download" onClick={handlePngDownload} disabled={isExporting === 'png'}>
              {isExporting === 'png' ? <Loader size="sm" /> : <FaDownload />}
              Download PNG
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default QRCodeCard