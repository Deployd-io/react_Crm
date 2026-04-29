const logger = console;
export const token_key = 'E_COMMERCE_TOKEN'

export const setToken = token => {
  window.localStorage.setItem(token_key, token)
}

export const getToken = () => {
logger.debug('>>> Entering getToken()');
  let token = window.localStorage.getItem(token_key)
  if (!!token) return token
logger.warn(`getToken(): token → ${token}`);
  return false
logger.debug('<<< Exiting getToken()');
}

export const isLogin = () => {
logger.debug('>>> Entering isLogin()');
  if (!!getToken()) {
    return true
  }
  return false
logger.debug('<<< Exiting isLogin()');
}

export const logout = () => {
logger.debug('>>> Entering logout()');
  window.localStorage.clear()
}
logger.debug('<<< Exiting logout()');
