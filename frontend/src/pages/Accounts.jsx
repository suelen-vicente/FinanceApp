import React, { useEffect, useState } from 'react'
import { listAccounts, createAccount } from '../api/accounts'

export default function Accounts() {

  const [accounts, setAccounts] = useState([])
  const [form, setForm] = useState({
    name: '',
    type: 'BROKERAGE',
    currency: 'CAD'
  })
  const [err, setErr] = useState(null)

  useEffect(() => {
    load()
  }, [])

  async function load() {
    try {
      const res = await listAccounts()
      setAccounts(res || [])
    } catch (e) {
      setErr(e.message)
    }
  }

  async function submit(e) {
    e.preventDefault()
    try {
      await createAccount(form)
      setForm({ name: '', type: 'BROKERAGE', currency: 'CAD' })
      load()
    } catch (e) {
      setErr(e.message)
    }
  }

  return (
    <div className="space-y-6">

      {/* Form */}
      <div className="card p-5 shadow-sm">
        <h3 className="font-semibold mb-3">Create New Account</h3>
        {err && <div className="text-red-600 mb-3">{err}</div>}

        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-3 gap-3">

          <input
            className="p-2 rounded-lg border"
            placeholder="Account name"
            value={form.name}
            onChange={e => setForm({ ...form, name: e.target.value })}
          />

          <select
            className="p-2 rounded-lg border"
            value={form.type}
            onChange={e => setForm({ ...form, type: e.target.value })}
          >
            <option value="BROKERAGE">Brokerage</option>
            <option value="SAVINGS">Savings</option>
            <option value="CHECKING">Checking</option>
            <option value="CRYPTO">Crypto</option>
          </select>

          <select
            className="p-2 rounded-lg border"
            value={form.currency}
            onChange={e => setForm({ ...form, currency: e.target.value })}
          >
            <option value="CAD">CAD</option>
            <option value="USD">USD</option>
            <option value="BRL">BRL</option>
            <option value="EUR">EUR</option>
          </select>

          <div className="sm:col-span-3 flex justify-end">
            <button className="soft-btn">Create</button>
          </div>
        </form>
      </div>

      {/* Accounts list */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {accounts.map(acc => (
          <div
            key={acc.id}
            className="card p-5 transition hover:-translate-y-1 hover:shadow-lg cursor-pointer"
          >
            <div className="font-semibold text-lg">{acc.name}</div>
            <div className="text-gray-500 text-sm">{acc.type}</div>
            <div className="mt-2 font-bold text-xl">
              {acc.currency} {(acc.balance || 0).toFixed(2)}
            </div>
          </div>
        ))}

        {accounts.length === 0 && (
          <div className="text-gray-500 text-sm">No accounts yet</div>
        )}
      </div>
    </div>
  )
}
