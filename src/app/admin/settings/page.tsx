'use client'

import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

interface Restaurant {
  name: string
  address: string | null
  phone: string | null
  primaryColor: string
  hours: string
}

const DEFAULT_HOURS = {
  monday: '7:00 AM – 9:00 PM',
  tuesday: '7:00 AM – 9:00 PM',
  wednesday: '7:00 AM – 9:00 PM',
  thursday: '7:00 AM – 9:00 PM',
  friday: '7:00 AM – 10:00 PM',
  saturday: '8:00 AM – 10:00 PM',
  sunday: '8:00 AM – 8:00 PM',
}

export default function AdminSettingsPage() {
  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
    primaryColor: '#0D9488',
  })
  const [hours, setHours] = useState<Record<string, string>>(DEFAULT_HOURS)
  const [saving, setSaving] = useState(false)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/admin/settings')
      .then(r => r.json())
      .then((d: Restaurant) => {
        setForm({
          name: d.name || '',
          address: d.address || '',
          phone: d.phone || '',
          primaryColor: d.primaryColor || '#0D9488',
        })
        try {
          const h = JSON.parse(d.hours || '{}')
          if (Object.keys(h).length > 0) setHours(h)
        } catch {}
        setLoading(false)
      })
  }, [])

  async function handleSave(e: React.FormEvent) {
    e.preventDefault()
    setSaving(true)
    try {
      const res = await fetch('/api/admin/settings', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, hours }),
      })
      if (!res.ok) throw new Error()
      toast.success('Settings saved!')
    } catch {
      toast.error('Failed to save settings')
    } finally {
      setSaving(false)
    }
  }

  if (loading) return <div className="text-center py-12 text-gray-400">Loading...</div>

  return (
    <div className="space-y-5 max-w-xl">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      <form onSubmit={handleSave} className="space-y-4">
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
          <h2 className="font-semibold text-gray-900">Restaurant Info</h2>

          {[
            { label: 'Restaurant Name', key: 'name', type: 'text', placeholder: 'The Coastal Kitchen' },
            { label: 'Address', key: 'address', type: 'text', placeholder: '42 Ocean Drive, Malibu, CA' },
            { label: 'Phone', key: 'phone', type: 'tel', placeholder: '(310) 555-0187' },
          ].map(field => (
            <div key={field.key}>
              <label className="text-sm font-medium text-gray-700 block mb-1">{field.label}</label>
              <input
                type={field.type}
                placeholder={field.placeholder}
                value={form[field.key as keyof typeof form]}
                onChange={e => setForm(f => ({ ...f, [field.key]: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-400"
              />
            </div>
          ))}

          <div>
            <label className="text-sm font-medium text-gray-700 block mb-2">Primary Color</label>
            <div className="flex items-center gap-3">
              <input
                type="color"
                value={form.primaryColor}
                onChange={e => setForm(f => ({ ...f, primaryColor: e.target.value }))}
                className="w-12 h-10 rounded-lg border border-gray-200 cursor-pointer p-1"
              />
              <div className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm font-mono text-gray-700">
                {form.primaryColor}
              </div>
            </div>
            <p className="text-xs text-gray-400 mt-1">Used for buttons, headers, and accents throughout the site.</p>
          </div>
        </div>

        {/* Hours */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-3">
          <h2 className="font-semibold text-gray-900">Opening Hours</h2>
          {Object.entries(hours).map(([day, time]) => (
            <div key={day} className="flex items-center gap-3">
              <span className="capitalize text-sm font-medium text-gray-700 w-24">{day}</span>
              <input
                value={time}
                onChange={e => setHours(h => ({ ...h, [day]: e.target.value }))}
                className="flex-1 border border-gray-200 rounded-xl px-3 py-2 text-sm focus:outline-none"
                placeholder="Closed"
              />
            </div>
          ))}
        </div>

        {/* Preview */}
        <div className="rounded-2xl p-4 text-white text-center" style={{ backgroundColor: form.primaryColor }}>
          <p className="text-sm opacity-90">Color preview — {form.name || 'Your Restaurant'}</p>
        </div>

        <button
          type="submit"
          disabled={saving}
          className="w-full bg-gray-900 text-white py-3 rounded-2xl font-semibold hover:bg-gray-800 disabled:opacity-60 transition"
        >
          {saving ? 'Saving...' : 'Save Settings'}
        </button>
      </form>
    </div>
  )
}
