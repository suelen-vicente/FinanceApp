import request, { getToken } from './client'

export async function login(email, password) {
  const res = await request('/auth/login', {
    method: 'POST',
    body: { email, password }
  });

  // Save token manually
  localStorage.setItem('token', res.token);

  return res;
}

export async function register(name, email, password){
  return request('/auth/register', { method: 'POST', body: { name, email, password } })
}
