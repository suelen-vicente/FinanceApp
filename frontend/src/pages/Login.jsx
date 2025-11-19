import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { login } from '../api/auth'

export default function Login(){
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState(null)
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      await login(email, password)
      nav('/dashboard')
    }catch(e){
      setErr(e.message)
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 card">
      <h2 className="text-2xl font-semibold mb-4">Welcome back</h2>
      <p className="text-sm text-gray-500 mb-4">Login to access your investments</p>
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-3 rounded-lg border" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full p-3 rounded-lg border" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="flex justify-end">
          <button className="soft-btn">Sign in</button>
        </div>
      </form>
    </div>
  )
}
