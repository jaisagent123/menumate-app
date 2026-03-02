'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/components/CartProvider'
import toast from 'react-hot-toast'
import { FiUser, FiPhone, FiMapPin } from 'react-icons/fi'

export default function CheckoutPage() {
  const { items, totalPrice, clearCart } = useCart()
  const router = useRouter()
  const [primaryColor, setPrimaryColor] = useState('#0D9488')
  const [form, setForm] = useState({
    customerName: '',
    customerPhone: '',
    type: 'PICKUP' as 'PICKUP' | 'DELIVERY',
    address: '',
  })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    fetch('/api/restaurant')
      .then(r => r.json())
      .then(d => { if (d.primaryColor) setPrimaryColor(d.primaryColor) })
      .catch(() => {})
  }, [])

  useEffect(() => {
    if (items.length === 0) router.push('/menu')
  }, [items, router])

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!form.customerName.trim() || !form.customerPhone.trim()) {
      toast.error('Please fill in your name and phone')
      return
    }
    if (form.type === 'DELIVERY' && !form.address.trim()) {
      toast.error('Please enter your delivery address')
      return
    }

    setSubmitting(true)
    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...form,
          items: items.map(i => ({ id: i.id, name: i.name, price: i.price, quantity: i.quantity })),
          total: totalPrice,
        }),
      })
      if (!res.ok) throw new Error('Failed')
      const order = await res.json()
      clearCart()
      router.push(`/order/${order.id}`)
    } catch {
      toast.error('Something went wrong. Please try again.')
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-8">
      {/* Header */}
      <div className="text-white shadow-md" style={{ backgroundColor: primaryColor }}>
        <div className="max-w-xl mx-auto px-4 py-4 flex items-center gap-3">
          <a href="/cart" className="text-white/80 hover:text-white">←</a>
          <h1 className="font-bold text-xl">Checkout</h1>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="max-w-xl mx-auto px-4 pt-6 space-y-4">
        {/* Contact */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
          <h2 className="font-semibold text-gray-900 text-lg">Contact Info</h2>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1.5">
              <FiUser size={14} /> Name
            </label>
            <input
              type="text"
              placeholder="Your name"
              value={form.customerName}
              onChange={e => setForm(f => ({ ...f, customerName: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
              style={{ '--tw-ring-color': primaryColor } as React.CSSProperties}
              required
            />
          </div>
          <div>
            <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1.5">
              <FiPhone size={14} /> Phone
            </label>
            <input
              type="tel"
              placeholder="(555) 000-0000"
              value={form.customerPhone}
              onChange={e => setForm(f => ({ ...f, customerPhone: e.target.value }))}
              className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:border-transparent"
              required
            />
          </div>
        </div>

        {/* Order type */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 space-y-4">
          <h2 className="font-semibold text-gray-900 text-lg">Order Type</h2>
          <div className="grid grid-cols-2 gap-3">
            {(['PICKUP', 'DELIVERY'] as const).map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setForm(f => ({ ...f, type }))}
                className="py-3 rounded-xl font-semibold text-sm border-2 transition"
                style={{
                  backgroundColor: form.type === type ? primaryColor : 'transparent',
                  borderColor: primaryColor,
                  color: form.type === type ? 'white' : primaryColor,
                }}
              >
                {type === 'PICKUP' ? '🏪 Pickup' : '🚗 Delivery'}
              </button>
            ))}
          </div>
          {form.type === 'DELIVERY' && (
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 flex items-center gap-1.5">
                <FiMapPin size={14} /> Delivery Address
              </label>
              <textarea
                placeholder="Enter your full address"
                value={form.address}
                onChange={e => setForm(f => ({ ...f, address: e.target.value }))}
                className="w-full border border-gray-200 rounded-xl px-4 py-2.5 text-sm focus:outline-none resize-none"
                rows={3}
                required
              />
            </div>
          )}
        </div>

        {/* Order summary */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h2 className="font-semibold text-gray-900 text-lg mb-3">Order Summary</h2>
          <div className="space-y-2">
            {items.map(item => (
              <div key={item.id} className="flex justify-between text-sm text-gray-700">
                <span>{item.name} × {item.quantity}</span>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t mt-3 pt-3 flex justify-between font-bold text-gray-900">
            <span>Total</span>
            <span>${totalPrice.toFixed(2)}</span>
          </div>
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full text-white py-4 rounded-2xl font-bold text-base shadow transition hover:opacity-90 disabled:opacity-60"
          style={{ backgroundColor: primaryColor }}
        >
          {submitting ? 'Placing Order...' : `Place Order — $${totalPrice.toFixed(2)}`}
        </button>
      </form>
    </div>
  )
}
