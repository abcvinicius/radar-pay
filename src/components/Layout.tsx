
import React from 'react'
import { NavLink } from 'react-router-dom'
import {BarChart3, CreditCard, Settings, Radar} from 'lucide-react'

interface LayoutProps {
  children: React.ReactNode
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-transparent pb-10">
      </header>

      {/* Main Content */}
      <main className="flex-1 pb-20">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-slate-800/90 backdrop-blur-sm border-t border-slate-700">
        <div className="max-w-md mx-auto px-4">
          <div className="flex justify-around py-2">
            <NavLink
              to="/dashboard"
              className={({ isActive }) =>
                `flex flex-col items-center py-2 px-4 rounded-lg transition-all ${
                  isActive
                    ? 'text-red-400 bg-red-500/20'
                    : 'text-slate-400 hover:text-white'
                }`
              }
            >
              <BarChart3 className="w-6 h-6" />
              <span className="text-xs mt-1">Dashboard</span>
            </NavLink>

            <NavLink
              to="/gastos"
              className={({ isActive }) =>
                `flex flex-col items-center py-2 px-4 rounded-lg transition-all ${
                  isActive
                    ? 'text-red-400 bg-red-500/20'
                    : 'text-slate-400 hover:text-white'
                }`
              }
            >
              <CreditCard className="w-6 h-6" />
              <span className="text-xs mt-1">Gastos</span>
            </NavLink>

            <NavLink
              to="/configuracoes"
              className={({ isActive }) =>
                `flex flex-col items-center py-2 px-4 rounded-lg transition-all ${
                  isActive
                    ? 'text-red-400 bg-red-500/20'
                    : 'text-slate-400 hover:text-white'
                }`
              }
            >
              <Settings className="w-6 h-6" />
              <span className="text-xs mt-1">Config</span>
            </NavLink>
          </div>
        </div>
      </nav>
    </div>
  )
}

export default Layout
