
import React from 'react'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="flex h-screen w-full overflow-hidden">
      {/* Main Content */}
      <main className="flex-1 h-screen overflow-y-auto min-w-0">
        <Outlet />
      </main>

    </div>
  )
}
