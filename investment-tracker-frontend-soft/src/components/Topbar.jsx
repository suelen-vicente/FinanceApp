import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { getToken } from '../api/client'
export default function Topbar(){
  const token = getToken()
  const nav = useNavigate()
  function logout(){
    localStorage.removeItem('token')
    nav('/login')
  }
  return (
    <header className="flex items-center justify-between card header-shadow">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-soft-pink flex items-center justify-center text-lg font-bold">IT</div>
        <div>
          <div className="text-sm text-gray-500">Investment Tracker</div>
          <div className="text-xs text-gray-400">Soft UI edition</div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        <Link to="/profile" className="text-sm text-gray-600">Profile</Link>
        {token ? <button className="soft-btn" onClick={logout}>Logout</button> : <Link to="/login" className="soft-btn">Login</Link>}
      </div>
    </header>
  )
}
