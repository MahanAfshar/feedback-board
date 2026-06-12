import { useLocation } from 'react-router'

export const useActivePath = () => {
  const { pathname } = useLocation()

  const isActive = (path) => {
    if (path === '/') {
      return pathname === '/'
    }

    return pathname.startsWith(path)
  }

  return {
    pathname,
    isActive
  }
}
