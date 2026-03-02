'use client'

import { useEffect, useState } from 'react'
import { QRCodeSVG } from 'qrcode.react'

export default function QRPage() {
  const [url, setUrl] = useState('')
  const [menuUrl, setMenuUrl] = useState('')

  useEffect(() => {
    const origin = window.location.origin
    setUrl(origin)
    setMenuUrl(origin + '/menu')
  }, [])

  function downloadSVG(targetId: string, filename: string) {
    const svg = document.getElementById(targetId)
    if (!svg) return
    const blob = new Blob([svg.outerHTML], { type: 'image/svg+xml' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = filename
    a.click()
  }

  const qrProps = {
    size: 240,
    level: 'M' as const,
    includeMargin: true,
  }

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-gray-900">QR Codes</h1>
      <p className="text-gray-500 text-sm">Print these QR codes and place them on tables for customers to scan and order.</p>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Menu QR */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center gap-4">
          <h2 className="font-semibold text-gray-900">Menu Page</h2>
          {menuUrl && (
            <QRCodeSVG id="qr-menu" value={menuUrl} {...qrProps} />
          )}
          <p className="text-xs text-gray-400 font-mono break-all text-center">{menuUrl}</p>
          <button
            onClick={() => downloadSVG('qr-menu', 'menumate-menu-qr.svg')}
            className="w-full py-2 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition"
          >
            Download SVG
          </button>
        </div>

        {/* Homepage QR */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 flex flex-col items-center gap-4">
          <h2 className="font-semibold text-gray-900">Homepage</h2>
          {url && (
            <QRCodeSVG id="qr-home" value={url} {...qrProps} />
          )}
          <p className="text-xs text-gray-400 font-mono break-all text-center">{url}</p>
          <button
            onClick={() => downloadSVG('qr-home', 'menumate-home-qr.svg')}
            className="w-full py-2 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition"
          >
            Download SVG
          </button>
        </div>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4 text-sm text-amber-800">
        <strong>Tip:</strong> In production, replace <code className="font-mono bg-amber-100 px-1 rounded">localhost:3000</code> with your actual domain for the QR codes to work for customers.
      </div>
    </div>
  )
}
