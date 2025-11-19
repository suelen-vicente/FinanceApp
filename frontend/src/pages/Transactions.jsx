import React, { useEffect, useState } from 'react'
import { listTransactions, createTransaction } from '../api/transactions'
import { listAccounts } from '../api/accounts'

export default function Transactions() {

  const [transactions, setTransactions] = useState([])
  const [accounts, setAccounts] = useState([])

  const [form, setForm] = useState({
    accountId: '',
    amount: '',
    type: 'DIVIDEND',
    transactionDate: ''
  })

  const [err, setErr] = useState(null)

  // Load accounts + transactions when page loads
  useEffect(() => {
    loadAccounts()
    loadTransactions()
  }, [])

  async function loadAccounts() {
    try {
      const res = await listAccounts()
      setAccounts(res || [])

      // Preselect first account if exists
      if (res?.length > 0) {
        setForm(f => ({ ...f, accountId: res[0].id }))
      }

    } catch (e) {
      setErr(e.message)
    }
  }

  async function loadTransactions() {
    try {
      const res = await listTransactions()
      setTransactions(res || [])
    } catch (e) {
      setErr(e.message)
    }
  }

  async function submit(e) {
    e.preventDefault()
    try {

      await createTransaction({
        accountId: form.accountId,
        amount: parseFloat(form.amount),
        type: form.type,
        transactionDate: form.transactionDate || new Date().toISOString()
      })

      setForm({
        accountId: accounts[0]?.id || '',
        amount: '',
        type: 'DIVIDEND',
        transactionDate: ''
      })

      loadTransactions()

    } catch (e) {
      setErr(e.message)
    }
  }

  return (
    <div>
      <div className="card p-4 mb-6">
        <h3 className="font-semibold mb-4">New Transaction</h3>
        {err && <div className="text-red-600 mb-3">{err}</div>}

        <form onSubmit={submit} className="grid grid-cols-1 sm:grid-cols-4 gap-3">

          {/* Account Dropdown */}
          <select
            className="p-2 rounded-lg border"
            value={form.accountId}
            onChange={e => setForm({ ...form, accountId: e.target.value })}
          >
            {accounts.length === 0 && <option>No accounts found</option>}
            {accounts.map(acc => (
              <option key={acc.id} value={acc.id}>
                {acc.name}
              </option>
            ))}
          </select>

          {/* Amount */}
          <input
            className="p-2 rounded-lg border"
            placeholder="amount"
            value={form.amount}
            onChange={e => setForm({ ...form, amount: e.target.value })}
          />

          {/* Transaction Type */}
          <select
            className="p-2 rounded-lg border"
            value={form.type}
            onChange={e => setForm({ ...form, type: e.target.value })}
          >
            <option value="DIVIDEND">DIVIDEND</option>
            <option value="BUY">BUY</option>
            <option value="SELL">SELL</option>
            <option value="DEPOSIT">DEPOSIT</option>
            <option value="WITHDRAW">WITHDRAW</option>
          </select>

          {/* Date */}
          <input
            type="datetime-local"
            className="p-2 rounded-lg border"
            value={form.transactionDate}
            onChange={e => setForm({ ...form, transactionDate: e.target.value })}
          />

          <div className="sm:col-span-4 flex justify-end mt-2">
            <button className="soft-btn">Create</button>
          </div>
        </form>
      </div>

      {/* Transaction list */}
      <div className="card p-4">
        <h3 className="font-semibold mb-3">All Transactions</h3>

        <ul className="divide-y">
          {transactions.map(t => (
            <li key={t.id} className="py-3 flex justify-between items-center">
              <div>
                <div className="font-medium">{t.type}</div>
                <div className="text-sm text-gray-500">
                  {accounts.find(a => a.id === t.accountId)?.name || 'Unknown account'}
                </div>
                <div className="text-xs text-gray-400">
                  {new Date(t.transactionDate).toLocaleString()}
                </div>
              </div>
              <div className="text-lg font-semibold">${t.amount}</div>
            </li>
          ))}

          {transactions.length === 0 && (
            <li className="text-sm text-gray-500">No transactions yet</li>
          )}
        </ul>
      </div>

    </div>
  )
}