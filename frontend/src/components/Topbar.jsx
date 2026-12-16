
import { Search, Bell, UserCircle } from 'lucide-react'

function Topbar() {
  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">

      {/* Page Title */}
      <div>
        <h2 className="text-xl font-semibold text-slate-800">
          Overview
        </h2>
        <p className="text-sm text-slate-500">
          Satellite Network Security Management
        </p>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-6">

        {/* Search */}
        <div className="flex items-center gap-2 bg-slate-100 px-4 py-2 rounded-lg">
          <Search size={18} className="text-slate-500" />
          <input
            type="text"
            placeholder="Search..."
            className="bg-transparent outline-none text-sm w-40"
          />
        </div>

        {/* Notifications */}
        <button className="relative text-slate-600 hover:text-slate-900">
          <Bell size={21} />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"></span>
        </button>

        {/* User Profile */}
        <div className="flex items-center gap-3 border-l border-slate-200 pl-5">
          <UserCircle size={34} className="text-slate-500" />
          <div>
            <p className="text-sm font-semibold text-slate-800">
              Administrator
            </p>
            <p className="text-xs text-slate-500">
              System Admin
            </p>
          </div>
        </div>

      </div>
    </header>
  )
}

export default Topbar
