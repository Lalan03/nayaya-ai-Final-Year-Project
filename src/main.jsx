import React from 'react'

import ReactDOM from 'react-dom/client'

import {
  BrowserRouter,
} from 'react-router-dom'

import App from './App'

import './index.css'

import {
  AuthProvider,
} from './context/AuthContext'

/* =========================
   THEME INIT
========================= */

const savedTheme =
  localStorage.getItem('theme')

if (savedTheme === 'light') {

  document.documentElement.classList.add(
    'light'
  )

} else {

  document.documentElement.classList.remove(
    'light'
  )

}

/* =========================
   ROOT RENDER
========================= */

ReactDOM.createRoot(
  document.getElementById('root')
).render(

  <React.StrictMode>

    <BrowserRouter>

      <AuthProvider>

        <App />

      </AuthProvider>

    </BrowserRouter>

  </React.StrictMode>

)