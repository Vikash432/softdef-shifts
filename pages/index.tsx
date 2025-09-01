import Sidebar from '@/components/Sidebar'
import TopBar from '@/components/TopBar'
import ShiftTable from '@/components/ShiftTable'

export default function Home() {
  return (
    <div className="flex h-screen">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <TopBar />
        <main className="flex-1 overflow-y-auto p-4">
          <ShiftTable />
        </main>
      </div>
    </div>
  )
}