
import Sidebar from '../components/Sidebar'
import Topbar from '../components/Topbar'

function DashboardLayout({ children }) {
  return (
    <div className="flex min-h-screen bg-[#F3F5F7]">

      {/* Sidebar */}
      <Sidebar />

      {/* Main Dashboard Area */}
      <div className="flex-1 flex flex-col min-w-0">

        {/* Topbar */}
        <Topbar />

        {/* Page Content */}
        <main className="flex-1 p-8">
          {children}
        </main>

      </div>
    </div>
  )
}

export default DashboardLayout
