import { db } from '@/lib/db'
import { FiShoppingBag, FiDollarSign, FiClock, FiCheckCircle } from 'react-icons/fi'

export const dynamic = 'force-dynamic'

export default async function AdminDashboard() {
  const restaurant = await db.restaurant.findFirst()
  if (!restaurant) return <div>No restaurant found.</div>

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const allOrders = await db.order.findMany({
    where: { restaurantId: restaurant.id },
    orderBy: { createdAt: 'desc' },
  })

  const todayOrders = allOrders.filter(o => new Date(o.createdAt) >= today)
  const todayRevenue = todayOrders.reduce((s, o) => s + o.total, 0)
  const activeOrders = allOrders.filter(o => ['NEW', 'PREPARING', 'READY'].includes(o.status))
  const recentOrders = allOrders.slice(0, 8)

  const statusColor: Record<string, string> = {
    NEW: 'bg-blue-100 text-blue-700',
    PREPARING: 'bg-amber-100 text-amber-700',
    READY: 'bg-green-100 text-green-700',
    COMPLETED: 'bg-gray-100 text-gray-600',
    CANCELLED: 'bg-red-100 text-red-600',
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-500 text-sm">{restaurant.name}</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Today's Orders", value: todayOrders.length, icon: FiShoppingBag, color: 'text-blue-500' },
          { label: "Today's Revenue", value: `$${todayRevenue.toFixed(2)}`, icon: FiDollarSign, color: 'text-green-500' },
          { label: 'Active Orders', value: activeOrders.length, icon: FiClock, color: 'text-amber-500' },
          { label: 'Total Orders', value: allOrders.length, icon: FiCheckCircle, color: 'text-purple-500' },
        ].map(stat => (
          <div key={stat.label} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
            <stat.icon className={`text-2xl mb-2 ${stat.color}`} />
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Recent orders */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
        <div className="px-5 py-4 border-b border-gray-100">
          <h2 className="font-semibold text-gray-900">Recent Orders</h2>
        </div>
        {recentOrders.length === 0 ? (
          <p className="p-5 text-gray-400 text-sm">No orders yet.</p>
        ) : (
          <div className="divide-y divide-gray-50">
            {recentOrders.map(order => (
              <div key={order.id} className="px-5 py-3 flex items-center gap-3">
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-gray-900 text-sm truncate">{order.customerName}</p>
                  <p className="text-xs text-gray-400">
                    {new Date(order.createdAt).toLocaleString()} · {order.type}
                  </p>
                </div>
                <span className="font-semibold text-gray-900 text-sm">${order.total.toFixed(2)}</span>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${statusColor[order.status] || 'bg-gray-100 text-gray-600'}`}>
                  {order.status}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
