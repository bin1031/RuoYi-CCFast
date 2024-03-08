import Cookies from 'js-cookie'

export const TokenKey = 'Admin-Token'
export const JFlowTokenKey = 'TOKEN__'


export function getToken() {
  return Cookies.get(TokenKey)
}

export function setToken(token) {
  // 设置Cookie作用域为
  // return Cookies.set(TokenKey, token,{ domain: '.ccflowable.cn' })
  return Cookies.set(TokenKey, token)
}

export function setJFlowToken(token) {
  // 设置Cookie作用域
  // return Cookies.set(JFlowTokenKey, token,{ domain: '.ccflowable.cn' });
  return Cookies.set(JFlowTokenKey, token);
}

export function removeToken() {
  Cookies.remove(TokenKey)
  Cookies.remove(JFlowTokenKey)
}
