import {
  Bell,
  Search,
  Scale,
  Menu,
  ChevronDown,
  LogOut,
  User,
  Settings,
  Moon,
  Sun,
} from 'lucide-react'

import {
  motion,
  AnimatePresence,
} from 'framer-motion'

import {
  useState,
  useEffect,
  useRef,
} from 'react'

import {
  useNavigate,
} from 'react-router-dom'

export default function Navbar() {

  const navigate = useNavigate()

  const dropdownRef = useRef(null)

  /* =========================
     STATES
  ========================== */

  const [profileOpen, setProfileOpen] =
    useState(false)

  const [theme, setTheme] =
    useState(
      localStorage.getItem('theme') ||
      'dark'
    )

  const [user, setUser] =
    useState({
      name: 'Advocate',
      role: 'Lawyer',
    })

  /* =========================
     USER LOAD
  ========================== */

  useEffect(() => {

    const storedUser =
      localStorage.getItem(
        'nyayaUser'
      )

    if (storedUser) {

      const parsedUser =
        JSON.parse(storedUser)

      setUser({

        name:
          parsedUser.name ||
          'Advocate',

        role:
          parsedUser.role ||
          'Lawyer',

      })

    }

  }, [])

  /* =========================
     THEME
  ========================== */

  useEffect(() => {

    if (theme === 'light') {

      document.documentElement.classList.add(
        'light'
      )

      document.documentElement.classList.add('light')

    } else {

      document.documentElement.classList.remove(
        'light'
      )

      document.documentElement.classList.remove(
  'light'
)

    }

    localStorage.setItem(
      'theme',
      theme
    )

  }, [theme])

  /* =========================
     OUTSIDE CLICK
  ========================== */

  useEffect(() => {

    const handleClickOutside =
      (event) => {

        if (
          dropdownRef.current &&
          !dropdownRef.current.contains(
            event.target
          )
        ) {

          setProfileOpen(false)

        }

      }

    document.addEventListener(
      'mousedown',
      handleClickOutside
    )

    return () => {

      document.removeEventListener(
        'mousedown',
        handleClickOutside
      )

    }

  }, [])

  /* =========================
     LOGOUT
  ========================== */

  const handleLogout = () => {

    localStorage.removeItem(
      'nyayaUser'
    )

    navigate('/login')

  }

  /* =========================
     COLORS
  ========================== */

  const isDark =
    theme === 'dark'

  return (

    <header
      className='
      sticky
      top-0

      z-40

      px-4
      md:px-6
      pt-4
      '
    >

      {/* =========================
          NAVBAR
      ========================== */}

      <div
        className={`
        
        relative
        overflow-hidden

        rounded-[28px]

        border

        backdrop-blur-3xl

        shadow-[0_10px_60px_rgba(0,0,0,0.25)]

        transition-all
        duration-300

        ${
          isDark
            ? `
            bg-[#020817]/90
            border-white/10
            `
            : `
            bg-white/90
            border-black/10
            `
        }
        
        `}
      >

        {/* BACKGROUND */}
        <div className='absolute inset-0 overflow-hidden pointer-events-none'>

          <div
            className={`
            
            absolute
            top-[-100px]
            left-[10%]

            w-[240px]
            h-[240px]

            rounded-full

            blur-3xl

            ${
              isDark
                ? 'bg-[#C89B3C]/10'
                : 'bg-yellow-300/20'
            }
            
            `}
          />

          <div
            className={`
            
            absolute
            bottom-[-120px]
            right-[10%]

            w-[260px]
            h-[260px]

            rounded-full

            blur-3xl

            ${
              isDark
                ? 'bg-[#FF9933]/10'
                : 'bg-orange-300/20'
            }
            
            `}
          />

        </div>

        {/* =========================
            CONTENT
        ========================== */}

        <div
          className='
          relative
          z-10

          h-[78px]

          px-4
          md:px-6

          flex
          items-center
          justify-between
          '
        >

          {/* =========================
              LEFT
          ========================== */}

          <div className='flex items-center gap-4'>

            {/* MOBILE MENU */}
            <button
              className={`
              
              xl:hidden

              w-11
              h-11

              rounded-2xl

              border

              flex
              items-center
              justify-center

              transition-all

              ${
                isDark
                  ? `
                  bg-white/[0.04]
                  border-white/10
                  text-white
                  `
                  : `
                  bg-black/[0.03]
                  border-black/10
                  text-black
                  `
              }
              
              `}
            >

              <Menu size={20} />

            </button>

            {/* LOGO */}
            <motion.div
              whileHover={{
                scale: 1.02,
              }}
              className='flex items-center gap-4 cursor-pointer'
            >

              {/* ICON */}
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

                shadow-[0_0_25px_rgba(251,191,36,0.30)]
                '
              >

                <Scale
                  size={24}
                  className='text-black'
                />

              </div>

              {/* TEXT */}
              <div className='hidden sm:block'>

                <h1
                  className='
                  text-[28px]
                  font-black

                  leading-none

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  bg-clip-text
                  text-transparent
                  '
                >

                  Nyaya AI

                </h1>

                <p
                  className={`
                  
                  text-[11px]

                  tracking-wide

                  mt-1

                  ${
                    isDark
                      ? 'text-slate-500'
                      : 'text-slate-600'
                  }
                  
                  `}
                >

                  Smart Judiciary Platform

                </p>

              </div>

            </motion.div>

          </div>

          {/* =========================
              SEARCH
          ========================== */}

          <div
            className='
            hidden
            lg:flex

            flex-1

            justify-center

            px-6
            '
          >

            <div className='relative w-full max-w-xl'>

              <Search
                size={18}
                className={`
                
                absolute
                left-4
                top-1/2
                -translate-y-1/2

                ${
                  isDark
                    ? 'text-slate-500'
                    : 'text-slate-400'
                }
                
                `}
              />

              <input
                type='text'
                placeholder='Search cases, FIRs, hearings...'
                className={`
                
                w-full
                h-12

                rounded-2xl

                border

                pl-11
                pr-4

                outline-none

                transition-all

                ${
                  isDark
                    ? `
                    bg-white/[0.04]
                    border-white/10
                    text-white
                    placeholder:text-slate-500
                    focus:border-[#C89B3C]/40
                    `
                    : `
                    bg-black/[0.03]
                    border-black/10
                    text-black
                    placeholder:text-slate-400
                    focus:border-[#FF9933]/40
                    `
                }
                
                `}
              />

            </div>

          </div>

          {/* =========================
              RIGHT
          ========================== */}

          <div className='flex items-center gap-3'>

            {/* =========================
                THEME TOGGLE
            ========================== */}

            <motion.button

              whileTap={{
                scale: 0.92,
              }}

              onClick={() =>
                setTheme(
                  isDark
                    ? 'light'
                    : 'dark'
                )
              }

              className={`
              
              relative

              w-12
              h-12

              rounded-2xl

              border

              flex
              items-center
              justify-center

              overflow-hidden

              transition-all

              ${
                isDark
                  ? `
                  bg-white/[0.04]
                  border-white/10
                  text-yellow-400
                  `
                  : `
                  bg-black/[0.03]
                  border-black/10
                  text-orange-500
                  `
              }
              
              `}
            >

              <AnimatePresence mode='wait'>

                {isDark ? (

                  <motion.div

                    key='moon'

                    initial={{
                      rotate: -90,
                      opacity: 0,
                    }}

                    animate={{
                      rotate: 0,
                      opacity: 1,
                    }}

                    exit={{
                      rotate: 90,
                      opacity: 0,
                    }}
                  >

                    <Moon size={20} />

                  </motion.div>

                ) : (

                  <motion.div

                    key='sun'

                    initial={{
                      rotate: -90,
                      opacity: 0,
                    }}

                    animate={{
                      rotate: 0,
                      opacity: 1,
                    }}

                    exit={{
                      rotate: 90,
                      opacity: 0,
                    }}
                  >

                    <Sun size={20} />

                  </motion.div>

                )}

              </AnimatePresence>

            </motion.button>

            {/* NOTIFICATION */}
            <motion.button

              whileHover={{
                y: -2,
              }}

              whileTap={{
                scale: 0.95,
              }}

              className={`
              
              relative

              w-12
              h-12

              rounded-2xl

              border

              flex
              items-center
              justify-center

              transition-all

              ${
                isDark
                  ? `
                  bg-white/[0.04]
                  border-white/10
                  text-white
                  `
                  : `
                  bg-black/[0.03]
                  border-black/10
                  text-black
                  `
              }
              
              `}
            >

              <Bell size={20} />

              <span
                className='
                absolute
                top-3
                right-3

                w-2.5
                h-2.5

                rounded-full

                bg-green-400
                animate-pulse
                '
              />

            </motion.button>

            {/* =========================
                PROFILE
            ========================== */}

            <div
              className='relative'
              ref={dropdownRef}
            >

              <motion.button

                whileHover={{
                  scale: 1.02,
                }}

                whileTap={{
                  scale: 0.98,
                }}

                onClick={() =>
                  setProfileOpen(
                    !profileOpen
                  )
                }

                className={`
                
                flex
                items-center
                gap-3

                h-12

                px-3
                pr-4

                rounded-2xl

                border

                transition-all

                ${
                  isDark
                    ? `
                    bg-white/[0.04]
                    border-white/10
                    `
                    : `
                    bg-black/[0.03]
                    border-black/10
                    `
                }
                
                `}
              >

                {/* AVATAR */}
                <div
                  className='
                  w-10
                  h-10

                  rounded-xl

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  flex
                  items-center
                  justify-center

                  text-black
                  font-bold
                  '
                >

                  {user.name?.charAt(0)}

                </div>

                {/* INFO */}
                <div className='hidden sm:block text-left'>

                  <p
                    className={`
                    
                    text-sm
                    font-semibold

                    ${
                      isDark
                        ? 'text-white'
                        : 'text-black'
                    }
                    
                    `}
                  >

                    {user.name}

                  </p>

                  <p
                    className={`
                    
                    text-[11px]

                    ${
                      isDark
                        ? 'text-slate-500'
                        : 'text-slate-600'
                    }
                    
                    `}
                  >

                    {user.role}

                  </p>

                </div>

                {/* ICON */}
                <ChevronDown
                  size={16}
                  className={`
                  
                  transition-all

                  ${
                    isDark
                      ? 'text-slate-400'
                      : 'text-slate-600'
                  }

                  ${
                    profileOpen
                      ? 'rotate-180'
                      : ''
                  }
                  
                  `}
                />

              </motion.button>

              {/* =========================
                  DROPDOWN
              ========================== */}

              <AnimatePresence>

                {profileOpen && (

                  <motion.div

                    initial={{
                      opacity: 0,
                      y: 10,
                    }}

                    animate={{
                      opacity: 1,
                      y: 0,
                    }}

                    exit={{
                      opacity: 0,
                      y: 10,
                    }}

                    transition={{
                      duration: 0.2,
                    }}

                    className={`
                    
                    absolute
                    right-0
                    top-[60px]

                    w-[240px]

                    rounded-[24px]

                    overflow-hidden

                    border

                    shadow-[0_20px_60px_rgba(0,0,0,0.35)]

                    ${
                      isDark
                        ? `
                        bg-[#0B1120]
                        border-white/10
                        `
                        : `
                        bg-white
                        border-black/10
                        `
                    }
                    
                    `}
                  >

                    {/* TOP */}
                    <div
                      className={`
                      
                      p-5

                      border-b

                      ${
                        isDark
                          ? 'border-white/10'
                          : 'border-black/10'
                      }
                      
                      `}
                    >

                      <div className='flex items-center gap-4'>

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
                          text-lg
                          font-bold
                          '
                        >

                          {user.name?.charAt(0)}

                        </div>

                        <div>

                          <h3
                            className={`
                            
                            font-semibold

                            ${
                              isDark
                                ? 'text-white'
                                : 'text-black'
                            }
                            
                            `}
                          >

                            {user.name}

                          </h3>

                          <p
                            className={`
                            
                            text-sm
                            mt-1

                            ${
                              isDark
                                ? 'text-slate-500'
                                : 'text-slate-600'
                            }
                            
                            `}
                          >

                            {user.role}

                          </p>

                        </div>

                      </div>

                    </div>

                    {/* MENU */}
                    <div className='p-3'>

                      {/* PROFILE */}
                      <button

                        onClick={() => {

                          navigate('/profile')

                          setProfileOpen(false)

                        }}

                        className={`
                        
                        w-full

                        flex
                        items-center
                        gap-3

                        px-4
                        py-3

                        rounded-2xl

                        transition-all

                        ${
                          isDark
                            ? `
                            text-slate-300
                            hover:bg-white/[0.04]
                            `
                            : `
                            text-slate-700
                            hover:bg-black/[0.04]
                            `
                        }
                        
                        `}
                      >

                        <User size={18} />

                        Profile

                      </button>

                      {/* SETTINGS */}
                      <button
                        className={`
                        
                        w-full

                        flex
                        items-center
                        gap-3

                        px-4
                        py-3

                        rounded-2xl

                        transition-all

                        ${
                          isDark
                            ? `
                            text-slate-300
                            hover:bg-white/[0.04]
                            `
                            : `
                            text-slate-700
                            hover:bg-black/[0.04]
                            `
                        }
                        
                        `}
                      >

                        <Settings size={18} />

                        Settings

                      </button>

                      {/* LOGOUT */}
                      <button

                        onClick={
                          handleLogout
                        }

                        className='
                        w-full

                        flex
                        items-center
                        gap-3

                        px-4
                        py-3

                        rounded-2xl

                        text-red-400

                        hover:bg-red-500/10

                        transition-all
                        '
                      >

                        <LogOut size={18} />

                        Logout

                      </button>

                    </div>

                  </motion.div>

                )}

              </AnimatePresence>

            </div>

          </div>

        </div>

      </div>

    </header>

  )

}