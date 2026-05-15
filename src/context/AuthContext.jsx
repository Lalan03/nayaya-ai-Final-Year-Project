import {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react'

import {
  signInWithPopup,
  onAuthStateChanged,
  signOut,
} from 'firebase/auth'

import {
  auth,
  provider,
} from '../firebase/firebase'

/* =========================
   CONTEXT
========================= */

const AuthContext =
  createContext()

/* =========================
   PROVIDER
========================= */

export const AuthProvider = ({
  children,
}) => {

  /* STATES */
  const [user, setUser] =
    useState(null)

  const [loading, setLoading] =
    useState(true)

  /* =========================
     GOOGLE LOGIN
  ========================== */

  const loginWithGoogle =
    async () => {

      try {

        setLoading(true)

        const result =
          await signInWithPopup(
            auth,
            provider
          )

        const firebaseUser =
          result.user

        /* USER ROLE */
        const role =
          localStorage.getItem(
            'role'
          ) || 'lawyer'

        /* USER DATA */
        const userData = {
          uid:
            firebaseUser.uid,

          name:
            firebaseUser.displayName,

          email:
            firebaseUser.email,

          photo:
            firebaseUser.photoURL,

          role,
        }

        /* STORE USER */
        localStorage.setItem(
          'nyayaUser',
          JSON.stringify(userData)
        )

        setUser(userData)

        return userData

      } catch (error) {

        console.error(
          'Google Login Error:',
          error
        )

      } finally {

        setLoading(false)

      }

    }

  /* =========================
     MANUAL LOGIN
  ========================== */

  const loginUser = (
    userData
  ) => {

    localStorage.setItem(
      'nyayaUser',
      JSON.stringify(userData)
    )

    setUser(userData)

  }

  /* =========================
     LOGOUT
  ========================== */

  const logout = async () => {

    try {

      await signOut(auth)

    } catch (error) {

      console.log(error)

    }

    /* CLEAR STORAGE */
    localStorage.removeItem(
      'nyayaUser'
    )

    localStorage.removeItem(
      'redirectAfterLogin'
    )

    setUser(null)

  }

  /* =========================
     AUTO LOGIN
  ========================== */

  useEffect(() => {

    /* LOCAL USER */
    const storedUser =
      localStorage.getItem(
        'nyayaUser'
      )

    if (storedUser) {

      try {

        const parsedUser =
          JSON.parse(
            storedUser
          )

        setUser(parsedUser)

      } catch (error) {

        console.log(error)

        localStorage.removeItem(
          'nyayaUser'
        )

      }

      setLoading(false)

      return

    }

    /* FIREBASE SESSION */
    const unsubscribe =
      onAuthStateChanged(
        auth,
        (
          currentUser
        ) => {

          if (currentUser) {

            const role =
              localStorage.getItem(
                'role'
              ) || 'lawyer'

            const userData = {
              uid:
                currentUser.uid,

              name:
                currentUser.displayName,

              email:
                currentUser.email,

              photo:
                currentUser.photoURL,

              role,
            }

            localStorage.setItem(
              'nyayaUser',
              JSON.stringify(
                userData
              )
            )

            setUser(userData)

          } else {

            setUser(null)

          }

          setLoading(false)

        }
      )

    return () =>
      unsubscribe()

  }, [])

  /* =========================
     CONTEXT VALUE
  ========================== */

  return (

    <AuthContext.Provider
      value={{

        user,
        loading,

        loginUser,
        loginWithGoogle,

        logout,

      }}
    >

      {children}

    </AuthContext.Provider>

  )

}

/* =========================
   CUSTOM HOOK
========================= */

export const useAuth = () =>
  useContext(AuthContext)