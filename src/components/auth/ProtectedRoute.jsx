import {
  Navigate,
  useLocation,
} from 'react-router-dom'

export default function ProtectedRoute({
  children,
  allowedRoles = [],
}) {

  const location =
    useLocation()

  /* =========================
     PUBLIC ROUTES
  ========================== */

  /*
    These pages are accessible
    without login
  */

  const publicRoutes = [
    '/',
    '/login',
    '/signup',
  ]

  /* =========================
     CURRENT PATH
  ========================== */

  const currentPath =
    location.pathname

  /* =========================
     PUBLIC ACCESS
  ========================== */

  if (
    publicRoutes.includes(
      currentPath
    )
  ) {

    return children

  }

  /* =========================
     STORED USER
  ========================== */

  const storedUser =
    localStorage.getItem(
      'nyayaUser'
    )

  /* =========================
     LOGIN REQUIRED
  ========================== */

  /*
    If user tries to open:
    /dashboard
    /assistant
    /lawyer
    /judge
    /fir
    /profile

    then login/signup required
  */

  if (!storedUser) {

    /* SAVE ROUTE */
    localStorage.setItem(
      'redirectAfterLogin',
      currentPath
    )

    return (
      <Navigate
        to='/login'
        replace
      />
    )

  }

  /* =========================
     PARSE USER
  ========================== */

  let user = null

  try {

    user = JSON.parse(
      storedUser
    )

  } catch (error) {

    localStorage.removeItem(
      'nyayaUser'
    )

    return (
      <Navigate
        to='/login'
        replace
      />
    )

  }

  /* =========================
     ROLE CHECK
  ========================== */

  if (
    allowedRoles.length > 0 &&
    !allowedRoles.includes(
      user.role?.toLowerCase()
    )
  ) {

    return (
      <Navigate
        to='/dashboard'
        replace
      />
    )

  }

  /* =========================
     ACCESS GRANTED
  ========================== */

  return children

}