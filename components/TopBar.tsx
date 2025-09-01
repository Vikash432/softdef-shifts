import { useState } from 'react'

export default function TopBar() {
  const [darkMode, setDarkMode] = useState(false)

  const toggleTheme = () => {
    document.documentElement.classList.toggle('dark')
    setDarkMode(!darkMode)
  }

  return (
    <header className="flex justify-between items-center p-4 border-b dark:border-gray-700">
      <div className="flex space-x-4">
        <button className="px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">Shift View</button>
        <button className="px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">Staff View</button>
        <button className="px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">Status All</button>
        <button className="px-3 py-1 rounded hover:bg-gray-200 dark:hover:bg-gray-700">Advanced Filter</button>
      </div>
      <button onClick={toggleTheme} className="px-3 py-1 rounded border dark:border-gray-600">
        {darkMode ? 'Light' : 'Dark'} Mode
      </button>
    </header>
  )
}