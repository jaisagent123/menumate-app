import Link from 'next/link'
import { db } from '@/lib/db'
import { FiMapPin, FiPhone, FiClock, FiArrowRight } from 'react-icons/fi'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return <div className="p-8 text-center">Restaurant not found.</div>

  const hours = JSON.parse(restaurant.hours || '{}') as Record<string, string>
  const primaryColor = restaurant.primaryColor || '#0D9488'

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <div
        className="relative flex flex-col items-center justify-center text-white text-center px-6 py-24 md:py-36"
        style={{ backgroundColor: primaryColor }}
      >
        <div className="absolute inset-0 opacity-10"
          style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)', backgroundSize: '60px 60px' }}
        />
        <h1 className="relative text-4xl md:text-6xl font-bold tracking-tight mb-3">{restaurant.name}</h1>
        <p className="relative text-lg md:text-xl opacity-90 mb-8 max-w-md">
          Fresh, coastal-inspired cuisine made with care
        </p>
        <Link
          href="/menu"
          className="relative inline-flex items-center gap-2 bg-white font-semibold px-8 py-3 rounded-full text-base shadow-lg transition hover:shadow-xl hover:scale-105"
          style={{ color: primaryColor }}
        >
          View Menu <FiArrowRight />
        </Link>
      </div>

      {/* Info cards */}
      <div className="max-w-3xl mx-auto px-4 py-12 grid gap-6 sm:grid-cols-3">
        {restaurant.address && (
          <div className="flex flex-col gap-2 p-5 rounded-2xl bg-gray-50 border border-gray-100">
            <FiMapPin className="text-2xl" style={{ color: primaryColor }} />
            <h3 className="font-semibold text-gray-900">Location</h3>
            <p className="text-sm text-gray-600">{restaurant.address}</p>
          </div>
        )}
        {restaurant.phone && (
          <div className="flex flex-col gap-2 p-5 rounded-2xl bg-gray-50 border border-gray-100">
            <FiPhone className="text-2xl" style={{ color: primaryColor }} />
            <h3 className="font-semibold text-gray-900">Phone</h3>
            <a href={`tel:${restaurant.phone}`} className="text-sm text-gray-600 hover:underline">{restaurant.phone}</a>
          </div>
        )}
        {Object.keys(hours).length > 0 && (
          <div className="flex flex-col gap-2 p-5 rounded-2xl bg-gray-50 border border-gray-100">
            <FiClock className="text-2xl" style={{ color: primaryColor }} />
            <h3 className="font-semibold text-gray-900">Hours</h3>
            <div className="text-sm text-gray-600 space-y-1">
              {Object.entries(hours).slice(0, 3).map(([day, time]) => (
                <div key={day} className="flex justify-between gap-2">
                  <span className="capitalize font-medium">{day.slice(0, 3)}</span>
                  <span>{time}</span>
                </div>
              ))}
              {Object.keys(hours).length > 3 && (
                <p className="text-xs text-gray-400 mt-1">+{Object.keys(hours).length - 3} more days</p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* CTA section */}
      <div className="max-w-3xl mx-auto px-4 pb-16 text-center">
        <div className="rounded-3xl p-10" style={{ backgroundColor: primaryColor + '1a' }}>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Ready to order?</h2>
          <p className="text-gray-600 mb-6">Browse our full menu and place an order for pickup or delivery.</p>
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 text-white font-semibold px-8 py-3 rounded-full text-base shadow transition hover:opacity-90"
            style={{ backgroundColor: primaryColor }}
          >
            Browse the Menu <FiArrowRight />
          </Link>
        </div>
      </div>
    </div>
  )
}
