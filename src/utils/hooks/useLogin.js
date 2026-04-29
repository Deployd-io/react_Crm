import React, {useCallback, useEffect, useState} from 'react'
const logger = console;
import {useSelector} from 'react-redux'
import {useHistory} from 'react-router'
import {Api} from '../Api'
import {logout} from '../localstorage'

function useLogin() {
logger.debug('>>> Entering useLogin()');
  const [loginInfo, setLoginInfo] = useState({
    loading: true,
    isLogin: false,
  })
  const {replace} = useHistory()
  const checkLogin = useCallback(async () => {
    const {statusCode, data} = await Api.getRequest(`/api/user/me`)
    // console.log({statusCode, data})
    if (statusCode === 400 || statusCode === 500) {
      replace('/')
      logout()
      return
    }
    setLoginInfo({loading: false, isLogin: true})
  }, [replace])
  useEffect(() => {
    checkLogin()
  }, [checkLogin])
  return {loginInfo}
logger.debug(`useLogin(): checkLogin → ${checkLogin}`);
logger.debug('<<< Exiting useLogin()');
}

export default useLogin
