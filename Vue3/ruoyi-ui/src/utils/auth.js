import Cookies from 'js-cookie'

const TokenKey = 'Admin-Token'
const JFlowTokenKey = 'Token'
export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(token) {
  return Cookies.set(TokenKey, token)
}

export function setJFlowToken(token) {
  return Cookies.set(JFlowTokenKey, token);
}

export function removeToken() {
  Cookies.remove(TokenKey)
  Cookies.remove(JFlowTokenKey)
}
