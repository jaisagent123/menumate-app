import { db } from '@/lib/db'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { FiCheckCircle, FiClock, FiPackage, FiTruck } from 'react-icons/fi'

export const dynamic = 'force-dynamic'

const STATUS_CONFIG = {
  NEW: { label: 'Order Received', icon: FiCheckCircle, color: 'text-blue-500', desc: 'We received your order and are reviewing it.' },
  PREPARING: { label: 'Preparing', icon: FiClock, color: 'text-amber-500', desc: 'Our kitchen is preparing your order now.' },
  READY: { label: 'Ready!', icon: FiPackage, color: 'text-green-500', desc: 'Your order is ready for pickup / out for delivery.' },
  COMPLETED: { label: 'Completed', icon: FiTruck, color: 'text-gray-500', desc: 'Your order has been completed. Enjoy!' },
  CANCELLED: { label: 'Cancelled', icon: FiCheckCircle, color: 'text-red-500', desc: 'This order was cancelled.' },
}

export default async function OrderPage({ params }: { params: Promise<{ orderId: string }> }) {
  const { orderId } = await params
  const order = await db.order.findUnique({ where: { id: orderId } })
  if (!order) notFound()

  const restaurant = await db.restaurant.findFirst()
  const primaryColor = restaurant?.primaryColor || '#0D9488'
  const status = STATUS_CONFIG[order.status as keyof typeof STATUS_CONFIG] || STATUS_CONFIG.NEW
  const StatusIcon = status.icon
  const orderItems = JSON.parse(order.items || '[]') as Array<{ name: string; quantity: number; price: number }>

  return (
    <div className="min-h-screen bg-gray-50 pb-12">
      <div className="text-white py-4 shadow-md" style={{ backgroundColor: primaryColor }}>
        <div className="max-w-xl mx-auto px-4">
          <h1 className="font-bold text-xl">Order Confirmation</h1>
        </div>
      </div>

      <div className="max-w-xl mx-auto px-4 pt-8 space-y-4">
        {/* Status card */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 text-center">
          <StatusIcon className={`text-5xl mx-auto mb-3 ${status.color}`} />
          <h2 className="text-2xl font-bold text-gray-900 mb-1">{status.label}</h2>
          <p className="text-gray-500 text-sm">{status.desc}</p>
          <div className="mt-4 inline-block bg-gray-100 px-3 py-1 rounded-full text-xs font-mono text-gray-600">
            #{order.id.slice(-8).toUpperCase()}
          </div>
        </div>

        {/* Order details */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-3">Order Details</h3>
          <div className="space-y-2 mb-4">
            {orderItems.map((item, i) => (
              <div key={i} className="flex justify-between text-sm text-gray-700">
                <span>{item.name} × {item.quantity}</span>
                <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t pt-3 flex justify-between font-bold text-gray-900">
            <span>Total</span>
            <span>${order.total.toFixed(2)}</span>
          </div>
        </div>

        {/* Customer info */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-semibold text-gray-900 mb-3">Customer Info</h3>
          <div className="space-y-1 text-sm text-gray-700">
            <p><span className="font-medium">Name:</span> {order.customerName}</p>
            <p><span className="font-medium">Phone:</span> {order.customerPhone}</p>
            <p><span className="font-medium">Type:</span> {order.type}</p>
            {order.address && <p><span className="font-medium">Address:</span> {order.address}</p>}
          </div>
        </div>

        <Link
          href="/menu"
          className="block text-center text-white py-3 rounded-2xl font-semibold transition hover:opacity-90"
          style={{ backgroundColor: primaryColor }}
        >
          Order More
        </Link>
      </div>
    </div>
  )
}
