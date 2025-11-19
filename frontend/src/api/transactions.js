import request, { getToken } from './client'

export function listTransactions(){
  return request('/transactions', { method: 'GET', token: getToken() })
}

export function createTransaction(payload){
  return request('/transactions', { method: 'POST', body: payload, token: getToken() })
}
