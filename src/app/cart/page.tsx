'use client'

import Link from 'next/link'
import { useCart } from '@/components/CartProvider'
import { FiTrash2, FiPlus, FiMinus, FiShoppingCart } from 'react-icons/fi'
import { useEffect, useState } from 'react'

export default function CartPage() {
  const { items, updateQuantity, removeItem, totalPrice, totalItems } = useCart()
  const [primaryColor, setPrimaryColor] = useState('#0D9488')

  useEffect(() => {
    fetch('/api/restaurant')
      .then(r => r.json())
      .then(d => { if (d.primaryColor) setPrimaryColor(d.primaryColor) })
      .catch(() => {})
  }, [])

  if (totalItems === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center gap-4 p-8">
        <FiShoppingCart className="text-6xl text-gray-300" />
        <h2 className="text-xl font-semibold text-gray-700">Your cart is empty</h2>
        <Link
          href="/menu"
          className="text-white px-6 py-3 rounded-full font-semibold transition hover:opacity-90"
          style={{ backgroundColor: primaryColor }}
        >
          Browse Menu
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-32">
      {/* Header */}
      <div className="text-white shadow-md" style={{ backgroundColor: primaryColor }}>
        <div className="max-w-xl mx-auto px-4 py-4 flex items-center gap-3">
          <Link href="/menu" className="text-white/80 hover:text-white">←</Link>
          <h1 className="font-bold text-xl">Your Cart</h1>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 pt-6 space-y-3">
        {items.map(item => (
          <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="flex-1">
              <p className="font-semibold text-gray-900">{item.name}</p>
              <p className="text-sm text-gray-500">${item.price.toFixed(2)} each</p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="w-8 h-8 rounded-full border-2 flex items-center justify-center transition hover:bg-gray-50"
                style={{ borderColor: primaryColor, color: primaryColor }}
              >
                <FiMinus size={13} />
              </button>
              <span className="w-6 text-center font-semibold">{item.quantity}</span>
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-white transition hover:opacity-90"
                style={{ backgroundColor: primaryColor }}
              >
                <FiPlus size={13} />
              </button>
            </div>
            <span className="font-bold text-gray-900 w-16 text-right">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
            <button
              onClick={() => removeItem(item.id)}
              className="text-gray-400 hover:text-red-500 transition"
            >
              <FiTrash2 />
            </button>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="fixed bottom-0 inset-x-0 bg-white border-t shadow-xl p-4">
        <div className="max-w-xl mx-auto">
          <div className="flex justify-between items-center mb-3 text-gray-700">
            <span>Subtotal ({totalItems} items)</span>
            <span className="font-bold text-lg">${totalPrice.toFixed(2)}</span>
          </div>
          <Link
            href="/checkout"
            className="block text-center text-white px-6 py-3 rounded-2xl font-semibold shadow transition hover:opacity-90"
            style={{ backgroundColor: primaryColor }}
          >
            Proceed to Checkout →
          </Link>
        </div>
      </div>
    </div>
  )
}
