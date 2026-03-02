'use client'

import { useEffect, useState } from 'react'
import toast from 'react-hot-toast'

interface Order {
  id: string
  customerName: string
  customerPhone: string
  type: string
  status: string
  total: number
  items: string
  address: string | null
  createdAt: string
}

const STATUSES = ['NEW', 'PREPARING', 'READY', 'COMPLETED', 'CANCELLED']

const STATUS_COLOR: Record<string, string> = {
  NEW: 'bg-blue-100 text-blue-700',
  PREPARING: 'bg-amber-100 text-amber-700',
  READY: 'bg-green-100 text-green-700',
  COMPLETED: 'bg-gray-100 text-gray-600',
  CANCELLED: 'bg-red-100 text-red-600',
}

const NEXT_STATUS: Record<string, string | null> = {
  NEW: 'PREPARING',
  PREPARING: 'READY',
  READY: 'COMPLETED',
  COMPLETED: null,
  CANCELLED: null,
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([])
  const [filter, setFilter] = useState('ALL')
  const [loading, setLoading] = useState(true)

  async function loadOrders() {
    const res = await fetch('/api/admin/orders')
    const data = await res.json()
    setOrders(data)
    setLoading(false)
  }

  useEffect(() => {
    loadOrders()
    const interval = setInterval(loadOrders, 15000)
    return () => clearInterval(interval)
  }, [])

  async function updateStatus(id: string, status: string) {
    const res = await fetch(`/api/admin/orders/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status }),
    })
    if (res.ok) {
      toast.success(`Order marked as ${status}`)
      loadOrders()
    } else {
      toast.error('Failed to update status')
    }
  }

  const filtered = filter === 'ALL' ? orders : orders.filter(o => o.status === filter)

  return (
    <div className="space-y-5">
      <h1 className="text-2xl font-bold text-gray-900">Orders</h1>

      {/* Filter */}
      <div className="flex gap-2 flex-wrap">
        {['ALL', ...STATUSES].map(s => (
          <button key={s}
            onClick={() => setFilter(s)}
            className={`px-3 py-1.5 rounded-full text-sm font-medium transition ${filter === s ? 'bg-gray-900 text-white' : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'}`}>
            {s}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="text-center py-12 text-gray-400">Loading...</div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12 text-gray-400">No orders found.</div>
      ) : (
        <div className="space-y-3">
          {filtered.map(order => {
            const orderItems = JSON.parse(order.items || '[]') as Array<{ name: string; quantity: number; price: number }>
            const nextStatus = NEXT_STATUS[order.status]
            return (
              <div key={order.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-gray-900">{order.customerName}</p>
                    <p className="text-xs text-gray-400">{order.customerPhone} · {order.type}</p>
                    <p className="text-xs text-gray-400">{new Date(order.createdAt).toLocaleString()}</p>
                    {order.address && <p className="text-xs text-gray-500 mt-1">📍 {order.address}</p>}
                  </div>
                  <div className="text-right">
                    <p className="font-bold text-gray-900">${order.total.toFixed(2)}</p>
                    <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${STATUS_COLOR[order.status] || ''}`}>
                      {order.status}
                    </span>
                  </div>
                </div>

                <div className="text-sm text-gray-600 space-y-0.5 border-t pt-3">
                  {orderItems.map((item, i) => (
                    <p key={i}>{item.quantity}× {item.name} — ${(item.price * item.quantity).toFixed(2)}</p>
                  ))}
                </div>

                <div className="flex gap-2 pt-1">
                  {nextStatus && (
                    <button
                      onClick={() => updateStatus(order.id, nextStatus)}
                      className="flex-1 py-2 rounded-xl bg-gray-900 text-white text-sm font-semibold hover:bg-gray-800 transition"
                    >
                      Mark as {nextStatus}
                    </button>
                  )}
                  {order.status !== 'CANCELLED' && order.status !== 'COMPLETED' && (
                    <button
                      onClick={() => updateStatus(order.id, 'CANCELLED')}
                      className="px-4 py-2 rounded-xl border border-red-200 text-red-600 text-sm font-medium hover:bg-red-50 transition"
                    >
                      Cancel
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
