import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register } from '../api/auth'

export default function Register(){
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [err, setErr] = useState(null)
  const nav = useNavigate()

  async function submit(e){
    e.preventDefault()
    try{
      await register(name, email, password)
      nav('/login')
    }catch(err){
      setErr(err.message)
    }
  }

  return (
    <div className="max-w-md mx-auto p-6 card">
      <h2 className="text-2xl font-semibold mb-4">Create an account</h2>
      {err && <div className="text-red-600 mb-2">{err}</div>}
      <form onSubmit={submit} className="space-y-3">
        <input className="w-full p-3 rounded-lg border" placeholder="Full name" value={name} onChange={e=>setName(e.target.value)} />
        <input className="w-full p-3 rounded-lg border" placeholder="email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input type="password" className="w-full p-3 rounded-lg border" placeholder="password" value={password} onChange={e=>setPassword(e.target.value)} />
        <div className="flex justify-end">
          <button className="soft-btn">Create account</button>
        </div>
      </form>
    </div>
  )
}
