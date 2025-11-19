import React, { useEffect, useState } from 'react'
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts'
import { listAccounts } from '../api/accounts'
import { listTransactions } from '../api/transactions'

export default function Dashboard(){
  const [accounts, setAccounts] = useState([])
  const [transactions, setTransactions] = useState([])

  useEffect(()=>{ load() }, [])

  async function load(){
    try{
      const a = await listAccounts()
      const t = await listTransactions()
      setAccounts(a || [])
      setTransactions(t || [])
    }catch(e){ console.error(e) }
  }

  const balance = accounts.reduce((s, a)=> s + (a.balance || 0), 0)
  const monthly = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 500 },
    { name: 'Apr', value: 450 },
    { name: 'May', value: 600 },
    { name: 'Jun', value: 520 },
  ]
  const pie = [
    { name: 'Dividends', value: 400 },
    { name: 'Growth', value: 300 },
    { name: 'Others', value: 200 },
  ]
  const COLORS = ['#8b5cf6', '#ffd6e0', '#e6fff5']

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="card p-4">
          <div className="text-sm text-gray-500">Total balance</div>
          <div className="text-2xl font-semibold">${balance.toFixed(2)}</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-500">Monthly income</div>
          <div className="text-2xl font-semibold">$1,240.00</div>
        </div>
        <div className="card p-4">
          <div className="text-sm text-gray-500">Dividends (30d)</div>
          <div className="text-2xl font-semibold">$320.00</div>
        </div>
      </div>

  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
    <div className="card p-4">
      <div className="text-sm text-gray-500 mb-2">Portfolio trend</div>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <LineChart data={monthly}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line type="monotone" dataKey="value" stroke="#8b5cf6" strokeWidth={3} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>

    <div className="card p-4">
      <div className="text-sm text-gray-500 mb-2">Allocation</div>
      <div style={{ width: '100%', height: 220 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie data={pie} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={70} fill="#8884d8">
              {pie.map((entry, index) => <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />)}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  </div>

      <div className="card p-4">
        <h3 className="font-semibold mb-3">Recent transactions</h3>
        <ul className="space-y-2">
          {transactions.slice(0,6).map(t => (
            <li key={t.id} className="flex justify-between">
              <div><strong>{t.type}</strong> <div className="text-sm text-gray-500">{t.description}</div></div>
              <div className="text-lg font-medium">${t.amount}</div>
            </li>
          ))}
          {transactions.length===0 && <li className="text-sm text-gray-500">No transactions yet</li>}
        </ul>
      </div>
    </div>
  )
}
