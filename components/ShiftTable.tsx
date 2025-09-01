import { staffGroups } from '@/data/shifts'

export default function ShiftTable() {
  return (
    <div className="space-y-6">
      {staffGroups.map((group) => (
        <div key={group.department}>
          <h2 className="font-bold text-lg mb-2">{group.department} ({group.employees.length})</h2>
          <div className="space-y-2">
            {group.employees.map((emp) => (
              <div key={emp.id} className="border p-3 rounded dark:border-gray-700 flex justify-between items-center">
                <div>
                  <p className="font-medium">{emp.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{emp.role}</p>
                </div>
                <div className="flex space-x-2">
                  {group.shifts.map((shift) => (
                    <div key={shift.id} className="bg-blue-500 text-white px-2 py-1 rounded text-xs">
                      {shift.time} | {shift.status}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      <button className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg">+</button>
    </div>
  )
}