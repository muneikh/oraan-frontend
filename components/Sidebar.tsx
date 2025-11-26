'use client'

import { usePathname } from 'next/navigation'
import Link from 'next/link'
import {
  LayoutGrid,
  BarChart3,
  History,
  AlertTriangle,
  BarChart2,
  Settings,
  PlaneTakeoff
} from 'lucide-react'

const navigationItems = [
  { icon: LayoutGrid, href: '/', label: 'Dashboard' },
  { icon: BarChart3, href: '/analytics', label: 'Analytics' },
  { icon: History, href: '/history', label: 'History' },
  { icon: AlertTriangle, href: '/incident', label: 'Incident' },
  { icon: BarChart2, href: '/statistics', label: 'Statistics' },
]

export default function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-16 flex flex-col items-center p-4 bg-gray-100 dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700">
      {/* Logo */}
      <div className="mb-8">
        <PlaneTakeoff className="w-8 h-8 text-primary" />
      </div>

      {/* Navigation */}
      <nav className="flex flex-col items-center space-y-6 flex-grow">
        {navigationItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.href}
              href={item.href}
              className={`p-2 rounded-lg transition ${
                isActive
                  ? 'bg-primary text-white'
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700'
              }`}
              title={item.label}
            >
              <Icon className="w-6 h-6" />
            </Link>
          )
        })}
      </nav>

      {/* Settings */}
      <div className="mt-auto">
        <Link
          href="/settings"
          className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition"
          title="Settings"
        >
          <Settings className="w-6 h-6" />
        </Link>
      </div>
    </aside>
  )
}
