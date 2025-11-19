import React from 'react'
import { Routes, Route, Link } from 'react-router-dom'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Accounts from './pages/Accounts'
import ProtectedRoute from './components/ProtectedRoute'
import Topbar from './components/Topbar'

export default function App(){
  return (
    <div className="container">
      <Topbar />
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-4 gap-6">
        <aside className="lg:col-span-1 card p-4">
          <div className="text-lg font-semibold mb-4">Menu</div>
          <nav className="space-y-2">
            <Link className="block p-2 rounded hover:bg-soft-mint" to="/dashboard">Dashboard</Link>
            <Link className="block p-2 rounded hover:bg-soft-mint" to="/transactions">Transactions</Link>
            <Link className="block p-2 rounded hover:bg-soft-mint" to="/accounts">Accounts</Link>
          </nav>
        </aside>

        <main className="lg:col-span-3">
          <Routes>
            <Route path="/" element={<div className="p-6 card">Welcome — open <Link to="/login" className="text-accent">Login</Link></div>} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/dashboard" element={<ProtectedRoute><Dashboard/></ProtectedRoute>} />
            <Route path="/transactions" element={<ProtectedRoute><Transactions/></ProtectedRoute>} />
            <Route path="/accounts" element={<ProtectedRoute><Accounts/></ProtectedRoute>} />
          </Routes>
        </main>
      </div>
    </div>
  )
}
