import { useState } from 'react'

import {
  Eye,
  EyeOff,
  Scale,
  Mail,
  Lock,
  User,
  Phone,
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

export default function SignupPage() {

  const navigate = useNavigate()

  /* =========================
     STATES
  ========================== */

  const [showPassword, setShowPassword] =
    useState(false)

  const [
    showConfirmPassword,
    setShowConfirmPassword,
  ] = useState(false)

  const [loading, setLoading] =
    useState(false)

  const [passwordError,
    setPasswordError] =
    useState('')

  const [formData, setFormData] =
    useState({

      fullName: '',

      email: '',

      phone: '',

      role: 'lawyer',

      password: '',

      confirmPassword: '',

    })

  /* =========================
     HANDLE CHANGE
  ========================== */

  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target

    setFormData({

      ...formData,

      [name]: value,

    })

    setPasswordError('')

  }

  /* =========================
     SIGNUP
  ========================== */

  const handleSignup = (e) => {

    e.preventDefault()

    if (
      formData.password !==
      formData.confirmPassword
    ) {

      setPasswordError(
        'Passwords do not match'
      )

      return

    }

    setLoading(true)

    setTimeout(() => {

      localStorage.setItem(
        'nyayaUser',

        JSON.stringify({

          name:
            formData.fullName,

          email:
            formData.email,

          role:
            formData.role,

          authenticated: true,

        })
      )

      navigate('/dashboard')

      setLoading(false)

    }, 1500)

  }

  /* =========================
     GOOGLE SIGNUP
  ========================== */

  const handleGoogleSignup = () => {

    localStorage.setItem(
      'nyayaUser',

      JSON.stringify({

        name:
          'Google User',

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

          {/* LEFT */}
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

              shadow-lg
              shadow-[#C89B3C]/20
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

        {/* MAIN CARD */}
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

            overflow-hidden
            '
          >

            {/* GLOW */}
            <div
              className='
              absolute
              top-[-80px]
              right-[-80px]

              w-[220px]
              h-[220px]

              rounded-full

              bg-[#C89B3C]/10

              blur-2xl
              '
            />

            {/* TOP */}
            <div className='relative z-10'>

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
                  AI Powered Judiciary Platform
                </span>

              </div>

            </div>

            {/* CENTER */}
            <div className='relative z-10'>

              <h1
                className='
                text-[64px]

                leading-[0.95]

                font-black
                '
              >

                Join The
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
                  Future
                </span>

                <br />

                Of Justice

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

                AI-powered legal ecosystem designed
                for lawyers, judges, police departments,
                and digital courtroom management.

              </p>

            </div>

            {/* FEATURES */}
            <div
              className='
              relative
              z-10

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

                backdrop-blur-xl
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

                <p className='text-slate-400 text-sm mt-2'>
                  Smart judgement engine
                </p>

              </div>

              {/* CARD */}
              <div
                className='
                rounded-3xl

                bg-white/5
                border border-white/10

                p-5

                backdrop-blur-xl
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

                <p className='text-slate-400 text-sm mt-2'>
                  Digital legal workflow
                </p>

              </div>

              {/* CARD */}
              <div
                className='
                rounded-3xl

                bg-white/5
                border border-white/10

                p-5

                backdrop-blur-xl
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

                <p className='text-slate-400 text-sm mt-2'>
                  Protected judiciary access
                </p>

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

            overflow-y-auto
            '
          >

            <div className='w-full max-w-xl'>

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
                  Create Account
                </h2>

                <p className='text-slate-400 mt-2'>
                  Create your secure judiciary account
                </p>

              </div>

              {/* FORM */}
              <form
                onSubmit={handleSignup}
                className='mt-8 space-y-5'
              >

                {/* ROW */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

                  {/* NAME */}
                  <div>

                    <label className='text-sm text-slate-300 mb-2 block'>
                      Full Name
                    </label>

                    <div className='relative'>

                      <User
                        size={18}
                        className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
                      />

                      <input
                        type='text'
                        name='fullName'
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder='Full name'
                        required
                        className='w-full h-12 rounded-2xl bg-white/5 border border-white/10 pl-12 pr-4 text-white outline-none focus:border-[#C89B3C] transition'
                      />

                    </div>

                  </div>

                  {/* PHONE */}
                  <div>

                    <label className='text-sm text-slate-300 mb-2 block'>
                      Phone
                    </label>

                    <div className='relative'>

                      <Phone
                        size={18}
                        className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
                      />

                      <input
                        type='text'
                        name='phone'
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder='Phone number'
                        required
                        className='w-full h-12 rounded-2xl bg-white/5 border border-white/10 pl-12 pr-4 text-white outline-none focus:border-[#C89B3C] transition'
                      />

                    </div>

                  </div>

                </div>

                {/* EMAIL + ROLE */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

                  {/* EMAIL */}
                  <div>

                    <label className='text-sm text-slate-300 mb-2 block'>
                      Email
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
                        placeholder='Email'
                        required
                        className='w-full h-12 rounded-2xl bg-white/5 border border-white/10 pl-12 pr-4 text-white outline-none focus:border-[#C89B3C] transition'
                      />

                    </div>

                  </div>

                  {/* ROLE */}
                  <div>

                    <label className='text-sm text-slate-300 mb-2 block'>
                      Role
                    </label>

                    <select
                      name='role'
                      value={formData.role}
                      onChange={handleChange}
                      className='w-full h-12 rounded-2xl bg-white/5 border border-white/10 px-4 text-white outline-none focus:border-[#C89B3C] transition'
                    >

                      <option value='lawyer' className='bg-[#0B1220]'>
                        Lawyer
                      </option>

                      <option value='judge' className='bg-[#0B1220]'>
                        Judge
                      </option>

                      <option value='police' className='bg-[#0B1220]'>
                        Police
                      </option>

                      <option value='admin' className='bg-[#0B1220]'>
                        Admin
                      </option>

                    </select>

                  </div>

                </div>

                {/* PASSWORDS */}
                <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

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
                        placeholder='Password'
                        required
                        className='w-full h-12 rounded-2xl bg-white/5 border border-white/10 pl-12 pr-12 text-white outline-none focus:border-[#C89B3C] transition'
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

                  {/* CONFIRM */}
                  <div>

                    <label className='text-sm text-slate-300 mb-2 block'>
                      Confirm Password
                    </label>

                    <div className='relative'>

                      <Lock
                        size={18}
                        className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-400'
                      />

                      <input
                        type={
                          showConfirmPassword
                            ? 'text'
                            : 'password'
                        }
                        name='confirmPassword'
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        placeholder='Confirm password'
                        required
                        className='w-full h-12 rounded-2xl bg-white/5 border border-white/10 pl-12 pr-12 text-white outline-none focus:border-[#C89B3C] transition'
                      />

                      <button
                        type='button'
                        onClick={() =>
                          setShowConfirmPassword(
                            !showConfirmPassword
                          )
                        }
                        className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-400'
                      >

                        {showConfirmPassword
                          ? <EyeOff size={18} />
                          : <Eye size={18} />
                        }

                      </button>

                    </div>

                  </div>

                </div>

                {/* ERROR */}
                {passwordError && (

                  <div
                    className='
                    rounded-2xl

                    bg-red-500/10
                    border border-red-500/20

                    px-4
                    py-3

                    text-red-400
                    text-sm
                    '
                  >

                    {passwordError}

                  </div>

                )}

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

                      Creating...

                    </>
                  ) : (
                    <>
                      Create Account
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

                onClick={handleGoogleSignup}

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

                hover:bg-slate-100

                transition-all
                '
              >

                <FcGoogle size={20} />

                Continue with Google

              </motion.button>

              {/* LOGIN */}
              <div className='text-center mt-5 text-slate-400'>

                Already have an account?{' '}

                <Link
                  to='/login'
                  className='text-[#C89B3C] hover:text-[#FF9933] font-semibold'
                >
                  Login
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