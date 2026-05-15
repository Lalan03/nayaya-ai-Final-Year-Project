import { useState } from 'react'

import {
  Eye,
  EyeOff,
  Scale,
  Mail,
  Lock,
  ArrowRight,
  ShieldCheck,
  Gavel,
  FileText,
  Sparkles,
} from 'lucide-react'

import { FcGoogle } from 'react-icons/fc'

import { motion } from 'framer-motion'

import {
  Link,
  useNavigate,
} from 'react-router-dom'

export default function LoginPage() {

  const navigate = useNavigate()

  /* =========================
     STATES
  ========================== */

  const [showPassword,
    setShowPassword] =
    useState(false)

  const [loading,
    setLoading] =
    useState(false)

  const [formData,
    setFormData] =
    useState({

      email: '',

      password: '',

      remember: true,

    })

  /* =========================
     HANDLE CHANGE
  ========================== */

  const handleChange = (e) => {

    const {
      name,
      value,
      type,
      checked,
    } = e.target

    setFormData({

      ...formData,

      [name]:
        type === 'checkbox'
          ? checked
          : value,

    })

  }

  /* =========================
     LOGIN
  ========================== */

  const handleLogin = (e) => {

    e.preventDefault()

    if (loading) return

    setLoading(true)

    setTimeout(() => {

      localStorage.setItem(
        'nyayaUser',

        JSON.stringify({

          email:
            formData.email,

          role:
            'lawyer',

          authenticated: true,

        })
      )

      navigate('/dashboard')

      setLoading(false)

    }, 1500)

  }

  /* =========================
     GOOGLE LOGIN
  ========================== */

  const handleGoogleLogin = () => {

    localStorage.setItem(
      'nyayaUser',

      JSON.stringify({

        email:
          'googleuser@gmail.com',

        role:
          'lawyer',

        authenticated: true,

      })
    )

    navigate('/dashboard')

  }

  return (

    <div
      className='
      h-screen
      overflow-hidden

      bg-[#020817]

      text-white

      flex
      flex-col

      relative
      '
    >

      {/* =========================
          BACKGROUND
      ========================== */}

      <div className='absolute inset-0 overflow-hidden'>

        <div
          className='
          absolute
          top-[-180px]
          left-[-150px]

          w-[420px]
          h-[420px]

          bg-[#C89B3C]/10

          rounded-full
          blur-3xl
          '
        />

        <div
          className='
          absolute
          bottom-[-180px]
          right-[-150px]

          w-[420px]
          h-[420px]

          bg-[#FF9933]/10

          rounded-full
          blur-3xl
          '
        />

        <div
          className='
          absolute
          inset-0

          opacity-[0.03]

          bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)]

          bg-[size:42px_42px]
          '
        />

      </div>

      {/* =========================
          HEADER
      ========================== */}

      <header
        className='
        h-[72px]

        border-b
        border-white/10

        bg-[#020817]/80
        backdrop-blur-xl

        relative
        z-20
        '
      >

        <div
          className='
          max-w-7xl
          mx-auto

          h-full

          px-5
          lg:px-8

          flex
          items-center
          justify-between
          '
        >

          {/* LOGO */}
          <Link
            to='/'
            className='flex items-center gap-4'
          >

            <div
              className='
              w-12
              h-12

              rounded-2xl

              bg-gradient-to-r
              from-[#C89B3C]
              to-[#FF9933]

              flex
              items-center
              justify-center
              '
            >

              <Scale
                className='text-black'
                size={24}
              />

            </div>

            <div>

              <h1
                className='
                text-2xl
                font-black

                bg-gradient-to-r
                from-[#C89B3C]
                to-[#FF9933]

                bg-clip-text
                text-transparent
                '
              >
                Nyaya AI
              </h1>

              <p className='text-slate-400 text-sm'>
                Smart Digital Judiciary
              </p>

            </div>

          </Link>

          {/* RIGHT */}
          <div
            className='
            hidden
            md:flex

            items-center
            gap-3

            px-4
            py-2

            rounded-full

            bg-white/5
            border border-white/10
            '
          >

            <ShieldCheck
              size={16}
              className='text-[#C89B3C]'
            />

            <span className='text-sm text-slate-300'>
              Secure Judiciary Access
            </span>

          </div>

        </div>

      </header>

      {/* =========================
          MAIN
      ========================== */}

      <main
        className='
        flex-1

        flex
        items-center
        justify-center

        px-4
        lg:px-8

        py-5

        relative
        z-10
        '
      >

        <motion.div

          initial={{
            opacity: 0,
            y: 20,
          }}

          animate={{
            opacity: 1,
            y: 0,
          }}

          transition={{
            duration: 0.5,
          }}

          className='
          w-full
          max-w-6xl

          h-[calc(100vh-150px)]

          rounded-[34px]

          overflow-hidden

          border
          border-white/10

          bg-[#081120]/95

          backdrop-blur-2xl

          shadow-[0_20px_80px_rgba(0,0,0,0.55)]

          grid
          grid-cols-1
          lg:grid-cols-[1.05fr_0.95fr]
          '
        >

          {/* =========================
              LEFT SIDE
          ========================== */}

          <div
            className='
            hidden
            lg:flex

            flex-col
            justify-between

            relative

            p-10

            border-r
            border-white/10
            '
          >

            <div>

              <div
                className='
                inline-flex
                items-center
                gap-3

                px-5
                py-3

                rounded-full

                bg-white/5
                border border-white/10
                '
              >

                <Sparkles
                  size={16}
                  className='text-[#C89B3C]'
                />

                <span className='text-slate-300'>
                  AI Powered Judiciary
                </span>

              </div>

              <h1
                className='
                text-[64px]

                leading-[0.95]

                font-black

                mt-8
                '
              >

                Welcome
                <br />

                Back To

                <br />

                <span
                  className='
                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  bg-clip-text
                  text-transparent
                  '
                >
                  Nyaya AI
                </span>

              </h1>

              <p
                className='
                text-slate-300

                text-lg

                leading-relaxed

                mt-7

                max-w-lg
                '
              >

                Access your secure judiciary dashboard,
                AI assistant, digital FIR system,
                and courtroom intelligence platform.

              </p>

            </div>

            {/* FEATURES */}
            <div
              className='
              grid
              grid-cols-3

              gap-4
              '
            >

              {/* CARD */}
              <div
                className='
                rounded-3xl

                bg-white/5
                border border-white/10

                p-5
                '
              >

                <div
                  className='
                  w-14
                  h-14

                  rounded-2xl

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  flex
                  items-center
                  justify-center

                  text-black
                  '
                >

                  <Gavel size={24} />

                </div>

                <h3 className='text-xl font-bold mt-5'>
                  AI Judge
                </h3>

              </div>

              {/* CARD */}
              <div
                className='
                rounded-3xl

                bg-white/5
                border border-white/10

                p-5
                '
              >

                <div
                  className='
                  w-14
                  h-14

                  rounded-2xl

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  flex
                  items-center
                  justify-center

                  text-black
                  '
                >

                  <FileText size={24} />

                </div>

                <h3 className='text-xl font-bold mt-5'>
                  Smart FIR
                </h3>

              </div>

              {/* CARD */}
              <div
                className='
                rounded-3xl

                bg-white/5
                border border-white/10

                p-5
                '
              >

                <div
                  className='
                  w-14
                  h-14

                  rounded-2xl

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  flex
                  items-center
                  justify-center

                  text-black
                  '
                >

                  <ShieldCheck size={24} />

                </div>

                <h3 className='text-xl font-bold mt-5'>
                  Secure
                </h3>

              </div>

            </div>

          </div>

          {/* =========================
              RIGHT SIDE
          ========================== */}

          <div
            className='
            flex
            items-center
            justify-center

            px-6
            lg:px-10

            py-8
            '
          >

            <div className='w-full max-w-md'>

              {/* MOBILE LOGO */}
              <div className='lg:hidden text-center mb-6'>

                <div
                  className='
                  w-20
                  h-20

                  rounded-full

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  flex
                  items-center
                  justify-center

                  mx-auto
                  '
                >

                  <Scale
                    className='text-black'
                    size={34}
                  />

                </div>

              </div>

              {/* HEADING */}
              <div>

                <h2
                  className='
                  text-4xl

                  font-black

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  bg-clip-text
                  text-transparent
                  '
                >
                  Login Account
                </h2>

                <p className='text-slate-400 mt-2'>
                  Continue to secure judiciary portal
                </p>

              </div>

              {/* FORM */}
              <form
                onSubmit={handleLogin}
                className='mt-8 space-y-5'
              >

                {/* EMAIL */}
                <div>

                  <label className='text-sm text-slate-300 mb-2 block'>
                    Email Address
                  </label>

                  <div className='relative'>

                    <Mail
                      size={18}
                      className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
                    />

                    <input
                      type='email'
                      name='email'
                      value={formData.email}
                      onChange={handleChange}
                      placeholder='Enter email'
                      required
                      className='w-full h-12 rounded-2xl bg-white/5 border border-white/10 pl-12 pr-4 text-white outline-none focus:border-[#C89B3C]'
                    />

                  </div>

                </div>

                {/* PASSWORD */}
                <div>

                  <label className='text-sm text-slate-300 mb-2 block'>
                    Password
                  </label>

                  <div className='relative'>

                    <Lock
                      size={18}
                      className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
                    />

                    <input
                      type={
                        showPassword
                          ? 'text'
                          : 'password'
                      }
                      name='password'
                      value={formData.password}
                      onChange={handleChange}
                      placeholder='Enter password'
                      required
                      className='w-full h-12 rounded-2xl bg-white/5 border border-white/10 pl-12 pr-12 text-white outline-none focus:border-[#C89B3C]'
                    />

                    <button
                      type='button'
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                      className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-400'
                    >

                      {showPassword
                        ? <EyeOff size={18} />
                        : <Eye size={18} />
                      }

                    </button>

                  </div>

                </div>

                {/* OPTIONS */}
                <div
                  className='
                  flex
                  items-center
                  justify-between

                  text-sm
                  '
                >

                  <label className='flex items-center gap-2 text-slate-400'>

                    <input
                      type='checkbox'
                      name='remember'
                      checked={formData.remember}
                      onChange={handleChange}
                      className='accent-[#C89B3C]'
                    />

                    Remember me

                  </label>

                  <button
                    type='button'
                    className='text-[#C89B3C]'
                  >
                    Forgot Password?
                  </button>

                </div>

                {/* BUTTON */}
                <motion.button

                  whileHover={{
                    scale: 1.01,
                  }}

                  whileTap={{
                    scale: 0.98,
                  }}

                  type='submit'

                  disabled={loading}

                  className='
                  w-full
                  h-12

                  rounded-2xl

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  text-black
                  font-bold

                  flex
                  items-center
                  justify-center
                  gap-3
                  '
                >

                  {loading ? (
                    <>
                      <div
                        className='
                        w-5
                        h-5

                        border-2
                        border-black
                        border-t-transparent

                        rounded-full
                        animate-spin
                        '
                      />

                      Logging in...

                    </>
                  ) : (
                    <>
                      Login
                      <ArrowRight size={18} />
                    </>
                  )}

                </motion.button>

              </form>

              {/* DIVIDER */}
              <div className='flex items-center gap-3 my-5'>

                <div className='flex-1 h-px bg-white/10' />

                <span className='text-slate-500 text-xs tracking-[3px]'>
                  OR
                </span>

                <div className='flex-1 h-px bg-white/10' />

              </div>

              {/* GOOGLE */}
              <motion.button

                whileHover={{
                  scale: 1.01,
                }}

                whileTap={{
                  scale: 0.98,
                }}

                onClick={handleGoogleLogin}

                className='
                w-full
                h-12

                rounded-2xl

                bg-white

                text-black
                font-semibold

                flex
                items-center
                justify-center
                gap-3
                '
              >

                <FcGoogle size={20} />

                Continue with Google

              </motion.button>

              {/* SIGNUP */}
              <div className='text-center mt-5 text-slate-400'>

                Don&apos;t have an account?{' '}

                <Link
                  to='/signup'
                  className='text-[#C89B3C] font-semibold'
                >
                  Create Account
                </Link>

              </div>

            </div>

          </div>

        </motion.div>

      </main>

      {/* =========================
          FOOTER
      ========================== */}

      <footer
        className='
        h-[55px]

        border-t
        border-white/10

        bg-[#020817]/80
        backdrop-blur-xl

        flex
        items-center
        justify-center

        text-slate-400
        text-sm

        relative
        z-20
        '
      >

        © 2026 Nyaya AI • Smart Judiciary Platform

      </footer>

    </div>

  )

}