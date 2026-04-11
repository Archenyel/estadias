export const getStoredUser = () => {
  const rawUser = localStorage.getItem('user')
  if (!rawUser) return null

  try {
    return JSON.parse(rawUser)
  } catch (_error) {
    return null
  }
}

export const isAuthenticated = () => localStorage.getItem('isLoggedIn') === 'true'

export const isAdmin = () => getStoredUser()?.role === 'admin'

export const clearSession = () => {
  localStorage.removeItem('isLoggedIn')
  localStorage.removeItem('token')
  localStorage.removeItem('user')
}