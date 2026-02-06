import { NavLink } from 'react-router-dom'
import { studentData } from '../data/studentData'

function Sidebar() {
  return (
    <div className="w-64 bg-gray-800 text-white h-screen fixed left-0 top-0 flex flex-col">
      <div className="p-6">
        <h2 className="text-2xl font-bold">Student Panel</h2>
      </div>

      <nav className="flex-1 px-3 py-2">
        <ul className="space-y-1">
          <li>
            <NavLink to="/" className={({ isActive }) => 
              isActive ? "block p-3 bg-blue-700 rounded-lg" : "block p-3 hover:bg-gray-700 rounded-lg"
            }>
              Bosh sahifa
            </NavLink>
          </li>
          <li>
            <NavLink to="/payments" className={({ isActive }) => 
              isActive ? "block p-3 bg-blue-700 rounded-lg" : "block p-3 hover:bg-gray-700 rounded-lg"
            }>
              To‘lovlarim
            </NavLink>
          </li>
          <li>
            <NavLink to="/groups" className={({ isActive }) => 
              isActive ? "block p-3 bg-blue-700 rounded-lg" : "block p-3 hover:bg-gray-700 rounded-lg"
            }>
              Guruhlarim
            </NavLink>
          </li>
          <li>
            <NavLink to="/statistics" className={({ isActive }) => 
              isActive ? "block p-3 bg-blue-700 rounded-lg" : "block p-3 hover:bg-gray-700 rounded-lg"
            }>
              Ko‘rsatkichlarim
            </NavLink>
          </li>
          <li>
            <NavLink to="/rating" className={({ isActive }) => 
              isActive ? "block p-3 bg-blue-700 rounded-lg" : "block p-3 hover:bg-gray-700 rounded-lg"
            }>
              Reyting
            </NavLink>
          </li>
          <li>
            <NavLink to="/shop" className={({ isActive }) => 
              isActive ? "block p-3 bg-blue-700 rounded-lg" : "block p-3 hover:bg-gray-700 rounded-lg"
            }>
              Do‘kon
            </NavLink>
          </li>
          <li>
            <NavLink to="/extra-lessons" className={({ isActive }) => 
              isActive ? "block p-3 bg-blue-700 rounded-lg" : "block p-3 hover:bg-gray-700 rounded-lg"
            }>
              Qo‘shimcha darslar
            </NavLink>
          </li>
          <li>
            <NavLink to="/settings" className={({ isActive }) => 
              isActive ? "block p-3 bg-blue-700 rounded-lg" : "block p-3 hover:bg-gray-700 rounded-lg"
            }>
              Sozlamalar
            </NavLink>
          </li>
        </ul>
      </nav>

      <div className="p-6 border-t border-gray-700 mt-auto">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            {studentData.fullName.charAt(0)}
          </div>
          <div>
            <p className="font-medium">{studentData.fullName}</p>
            <p className="text-sm text-gray-400">Talaba</p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Sidebar