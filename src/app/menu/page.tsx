'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useCart } from '@/components/CartProvider'
import toast from 'react-hot-toast'
import { FiShoppingCart, FiPlus, FiMinus } from 'react-icons/fi'

interface MenuItem {
  id: string
  name: string
  description: string | null
  price: number
  dietaryTags: string
  available: boolean
}

interface Category {
  id: string
  name: string
  items: MenuItem[]
}

interface Restaurant {
  name: string
  primaryColor: string
}

const TAG_COLORS: Record<string, string> = {
  vegan: 'bg-green-100 text-green-800',
  vegetarian: 'bg-emerald-100 text-emerald-800',
  'gluten-free': 'bg-amber-100 text-amber-800',
}

export default function MenuPage() {
  const [categories, setCategories] = useState<Category[]>([])
  const [restaurant, setRestaurant] = useState<Restaurant | null>(null)
  const [loading, setLoading] = useState(true)
  const { addItem, items, updateQuantity, totalItems } = useCart()

  useEffect(() => {
    fetch('/api/menu')
      .then(r => r.json())
      .then(data => {
        setRestaurant(data.restaurant)
        setCategories(data.categories)
        setLoading(false)
      })
  }, [])

  const primaryColor = restaurant?.primaryColor || '#0D9488'

  function getQty(id: string) {
    return items.find(i => i.id === id)?.quantity || 0
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin w-8 h-8 border-4 border-gray-200 rounded-full" style={{ borderTopColor: primaryColor }} />
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-24">
      {/* Header */}
      <div className="sticky top-0 z-40 text-white shadow-md" style={{ backgroundColor: primaryColor }}>
        <div className="max-w-3xl mx-auto px-4 py-3 flex items-center justify-between">
          <div>
            <Link href="/" className="text-white/80 text-sm hover:text-white">← Home</Link>
            <h1 className="font-bold text-xl">{restaurant?.name}</h1>
          </div>
          <Link href="/cart" className="relative flex items-center gap-1 bg-white/20 hover:bg-white/30 px-3 py-2 rounded-full transition">
            <FiShoppingCart className="text-lg" />
            <span className="font-medium text-sm">Cart</span>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
        {/* Category nav */}
        <div className="max-w-3xl mx-auto px-4 pb-2 flex gap-2 overflow-x-auto">
          {categories.map(cat => (
            <a key={cat.id} href={`#cat-${cat.id}`}
              className="whitespace-nowrap text-sm bg-white/20 hover:bg-white/30 px-3 py-1 rounded-full transition">
              {cat.name}
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 pt-6 space-y-10">
        {categories.map(cat => (
          <section key={cat.id} id={`cat-${cat.id}`}>
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b pb-2">{cat.name}</h2>
            <div className="space-y-3">
              {cat.items.map(item => {
                const tags = JSON.parse(item.dietaryTags || '[]') as string[]
                const qty = getQty(item.id)
                return (
                  <div key={item.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex gap-4 items-start">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-semibold text-gray-900 leading-snug">{item.name}</h3>
                        <span className="font-bold text-gray-900 whitespace-nowrap">${item.price.toFixed(2)}</span>
                      </div>
                      {item.description && (
                        <p className="text-sm text-gray-500 mt-1 leading-relaxed">{item.description}</p>
                      )}
                      {tags.length > 0 && (
                        <div className="flex gap-1 mt-2 flex-wrap">
                          {tags.map(tag => (
                            <span key={tag} className={`text-xs px-2 py-0.5 rounded-full font-medium ${TAG_COLORS[tag] || 'bg-gray-100 text-gray-600'}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                    <div className="flex-shrink-0 pt-1">
                      {qty === 0 ? (
                        <button
                          onClick={() => {
                            addItem({ id: item.id, name: item.name, price: item.price })
                            toast.success(`${item.name} added!`)
                          }}
                          className="flex items-center gap-1 text-white px-3 py-1.5 rounded-full text-sm font-semibold transition hover:opacity-90"
                          style={{ backgroundColor: primaryColor }}
                        >
                          <FiPlus /> Add
                        </button>
                      ) : (
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => updateQuantity(item.id, qty - 1)}
                            className="w-7 h-7 rounded-full border-2 flex items-center justify-center transition hover:bg-gray-50"
                            style={{ borderColor: primaryColor, color: primaryColor }}
                          >
                            <FiMinus size={12} />
                          </button>
                          <span className="w-6 text-center font-semibold text-sm">{qty}</span>
                          <button
                            onClick={() => addItem({ id: item.id, name: item.name, price: item.price })}
                            className="w-7 h-7 rounded-full flex items-center justify-center text-white transition hover:opacity-90"
                            style={{ backgroundColor: primaryColor }}
                          >
                            <FiPlus size={12} />
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )
              })}
            </div>
          </section>
        ))}
      </div>

      {totalItems > 0 && (
        <div className="fixed bottom-0 inset-x-0 p-4 bg-white border-t shadow-lg">
          <div className="max-w-3xl mx-auto">
            <Link
              href="/cart"
              className="flex items-center justify-between text-white px-6 py-3 rounded-2xl font-semibold shadow transition hover:opacity-90"
              style={{ backgroundColor: primaryColor }}
            >
              <span className="bg-white/20 rounded-full px-2 py-0.5 text-sm">{totalItems} items</span>
              <span>View Cart</span>
              <FiShoppingCart />
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
