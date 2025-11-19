import request, { getToken } from './client'

export function listAccounts(){
  return request('/accounts', { method: 'GET', token: getToken() })
}

export function createAccount(payload){
  return request('/accounts', { method: 'POST', body: payload, token: getToken() })
}
