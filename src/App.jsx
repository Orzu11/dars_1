import { Routes, Route } from 'react-router-dom'
import Sidebar from './components/Sidebar'

import Dashboard from './pages/Dashboard'
import Payments from './pages/Payments'
import MyGroups from './pages/MyGroups'
import Statistics from './pages/Statistics'
import Rating from './pages/Rating'
import Shop from './pages/Shop'
import ExtraLessons from './pages/ExtraLessons'
import Settings from './pages/Settings'

function App() {
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <main className="flex-1 ml-64 bg-gray-50">
        <div className="p-6 md:p-10">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/groups" element={<MyGroups />} />
            <Route path="/statistics" element={<Statistics />} />
            <Route path="/rating" element={<Rating />} />
            <Route path="/shop" element={<Shop />} />
            <Route path="/extra-lessons" element={<ExtraLessons />} />
            <Route path="/settings" element={<Settings />} />

            <Route path="*" element={
              <div className="text-center py-20">
                <h1 className="text-6xl font-bold text-red-600">404</h1>
                <p className="text-2xl mt-4 text-gray-700">Sahifa topilmadi</p>
              </div>
            } />
          </Routes>
        </div>
      </main>
    </div>
  )
}

export default App