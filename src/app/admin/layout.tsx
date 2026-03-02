'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { FiGrid, FiList, FiShoppingBag, FiSettings, FiCamera } from 'react-icons/fi'

const NAV = [
  { href: '/admin', label: 'Dashboard', icon: FiGrid, exact: true },
  { href: '/admin/menu', label: 'Menu', icon: FiList },
  { href: '/admin/orders', label: 'Orders', icon: FiShoppingBag },
  { href: '/admin/settings', label: 'Settings', icon: FiSettings },
  { href: '/admin/qr', label: 'QR Code', icon: FiCamera },
]

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-gray-100 flex">
      {/* Sidebar */}
      <aside className="hidden md:flex flex-col w-56 bg-gray-900 text-white fixed inset-y-0">
        <div className="px-4 py-5 border-b border-gray-700">
          <p className="text-xs text-gray-400 uppercase font-semibold tracking-wide">MenuMate</p>
          <h2 className="font-bold text-lg">Admin</h2>
        </div>
        <nav className="flex-1 p-3 space-y-1">
          {NAV.map(({ href, label, icon: Icon, exact }) => {
            const active = exact ? pathname === href : pathname.startsWith(href)
            return (
              <Link key={href} href={href}
                className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition ${active ? 'bg-white/10 text-white' : 'text-gray-400 hover:bg-white/5 hover:text-white'}`}>
                <Icon size={16} />
                {label}
              </Link>
            )
          })}
        </nav>
        <div className="p-3 border-t border-gray-700">
          <Link href="/" className="text-gray-400 text-sm hover:text-white">← Back to site</Link>
        </div>
      </aside>

      {/* Mobile bottom nav */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 bg-gray-900 text-white flex z-50">
        {NAV.map(({ href, label, icon: Icon, exact }) => {
          const active = exact ? pathname === href : pathname.startsWith(href)
          return (
            <Link key={href} href={href}
              className={`flex-1 flex flex-col items-center py-2 text-xs gap-1 ${active ? 'text-white' : 'text-gray-500'}`}>
              <Icon size={18} />
              {label}
            </Link>
          )
        })}
      </nav>

      <main className="flex-1 md:ml-56 p-4 md:p-8 pb-24 md:pb-8">
        {children}
      </main>
    </div>
  )
}
