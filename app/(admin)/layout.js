import Sidebar from '@/components/admin/Sidebar'
import Navbar from '@/components/admin/Navbar'
import AuthGuard from '@/components/admin/AuthGuard'

export default function AdminLayout({ children }) {
  return (
    <AuthGuard>
      <div className="flex min-h-screen bg-background">
        <Sidebar />
        <div className="flex-1 min-w-0 flex flex-col">
          <Navbar />
          <main className="flex-1 px-4 md:px-6 py-6 md:py-8">
            <div className="mx-auto max-w-[1500px]">{children}</div>
          </main>
        </div>
      </div>
    </AuthGuard>
  )
}
