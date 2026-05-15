import { useState } from 'react'

import { NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  MessageSquare,
  Briefcase,
  Scale,
  FileText,
  User,
  Menu,
  ChevronLeft,
  Gavel,
} from 'lucide-react'

import {
  motion,
  AnimatePresence,
} from 'framer-motion'

const menus = [
  {
    title: 'Dashboard',
    icon: LayoutDashboard,
    path: '/dashboard',
  },

  {
    title: 'AI Assistant',
    icon: MessageSquare,
    path: '/assistant',
  },

  {
    title: 'Lawyer Hub',
    icon: Briefcase,
    path: '/lawyer',
  },

  {
    title: 'AI Judge',
    icon: Scale,
    path: '/judge',
  },

  {
    title: 'FIR Center',
    icon: FileText,
    path: '/fir',
  },

  {
    title: 'Profile',
    icon: User,
    path: '/profile',
  },
]

export default function Sidebar() {

  const [collapsed, setCollapsed] =
    useState(false)

  const [mobileOpen, setMobileOpen] =
    useState(false)

  return (

    <>

      {/* =========================
          MOBILE TOPBAR
      ========================== */}

      <div
        className='
        xl:hidden

        fixed
        top-0
        left-0
        right-0

        z-50

        h-[72px]

        bg-[#020817]/95

        backdrop-blur-3xl

        border-b
        border-white/10

        flex
        items-center
        justify-between

        px-5
        '
      >

        {/* LOGO */}
        <div className='flex items-center gap-3'>

          <div
            className='
            w-11
            h-11

            rounded-2xl

            bg-gradient-to-r
            from-[#C89B3C]
            to-[#FF9933]

            flex
            items-center
            justify-center
            '
          >

            <Gavel
              size={22}
              className='text-black'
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

          </div>

        </div>

        {/* MENU */}
        <button

          onClick={() =>
            setMobileOpen(true)
          }

          className='
          w-11
          h-11

          rounded-2xl

          bg-white/[0.05]

          border
          border-white/10

          flex
          items-center
          justify-center

          text-white
          '
        >

          <Menu size={22} />

        </button>

      </div>

      {/* =========================
          DESKTOP SIDEBAR
      ========================== */}

      <motion.aside

        animate={{
          width: collapsed
            ? 110
            : 290,
        }}

        transition={{
          duration: 0.3,
        }}

        className='
        hidden
        xl:flex

        relative

        min-h-screen

        flex-col

        bg-[#020817]/95

        border-r
        border-white/10

        backdrop-blur-3xl
        '
      >

        {/* BACKGROUND */}
        <div className='absolute inset-0 overflow-hidden pointer-events-none'>

          <div
            className='
            absolute
            top-[-120px]
            left-[-120px]

            w-[260px]
            h-[260px]

            rounded-full

            bg-[#C89B3C]/10

            blur-3xl
            '
          />

          <div
            className='
            absolute
            bottom-[-120px]
            right-[-120px]

            w-[260px]
            h-[260px]

            rounded-full

            bg-[#FF9933]/10

            blur-3xl
            '
          />

        </div>

        {/* MAIN */}
        <div
          className='
          relative
          z-10

          flex
          flex-col

          h-full

          px-4
          py-5
          '
        >

          {/* =========================
              HEADER
          ========================== */}

          <div
            className='
            flex
            items-center
            justify-between

            mb-10
            '
          >

            {/* LOGO */}
            <div
              className={`
              
              flex
              items-center

              ${
                collapsed
                  ? 'justify-center w-full'
                  : 'gap-4'
              }
              
              `}
            >

              {/* ICON */}
              <div
                className='
                min-w-[62px]
                h-[62px]

                rounded-[22px]

                bg-gradient-to-r
                from-[#C89B3C]
                to-[#FF9933]

                flex
                items-center
                justify-center

                shadow-[0_0_35px_rgba(251,191,36,0.30)]
                '
              >

                <Gavel
                  size={28}
                  className='text-black'
                />

              </div>

              {/* TEXT */}
              {!collapsed && (

                <motion.div
                  initial={{
                    opacity: 0,
                  }}
                  animate={{
                    opacity: 1,
                  }}
                >

                  <h1
                    className='
                    text-[30px]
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

                  <p className='text-slate-500 text-sm mt-2'>
                    Judiciary Platform
                  </p>

                </motion.div>

              )}

            </div>

            {/* COLLAPSE BUTTON */}
            {!collapsed && (

              <button

                onClick={() =>
                  setCollapsed(true)
                }

                className='
                w-10
                h-10

                rounded-xl

                bg-white/[0.04]

                border
                border-white/10

                flex
                items-center
                justify-center

                text-slate-400

                hover:bg-white/[0.08]

                transition-all
                '
              >

                <ChevronLeft size={18} />

              </button>

            )}

          </div>

          {/* OPEN BUTTON */}
          {collapsed && (

            <button

              onClick={() =>
                setCollapsed(false)
              }

              className='
              w-full
              h-11

              rounded-2xl

              bg-white/[0.04]

              border
              border-white/10

              flex
              items-center
              justify-center

              text-white

              mb-8
              '
            >

              <Menu size={20} />

            </button>

          )}

          {/* =========================
              MENUS
          ========================== */}

          <div className='flex flex-col gap-3'>

            {menus.map((menu, index) => {

              const Icon = menu.icon

              return (

                <motion.div
                  key={menu.path}

                  initial={{
                    opacity: 0,
                    x: -20,
                  }}

                  animate={{
                    opacity: 1,
                    x: 0,
                  }}

                  transition={{
                    delay: index * 0.05,
                  }}
                >

                  <NavLink
                    to={menu.path}

                    className={({ isActive }) => `
                    
                    group

                    relative

                    flex
                    items-center

                    ${
                      collapsed
                        ? 'justify-center'
                        : 'justify-between'
                    }

                    rounded-[22px]

                    px-4
                    py-4

                    transition-all
                    duration-300

                    ${
                      isActive
                        ? `
                        bg-gradient-to-r
                        from-[#C89B3C]
                        to-[#FF9933]

                        text-black

                        shadow-[0_10px_30px_rgba(251,191,36,0.25)]
                        `
                        : `
                        text-slate-300

                        hover:bg-white/[0.04]

                        border
                        border-transparent

                        hover:border-white/10
                        `
                    }
                    
                    `}
                  >

                    {({ isActive }) => (

                      <>

                        {/* LEFT */}
                        <div
                          className={`
                          
                          flex
                          items-center

                          ${
                            collapsed
                              ? ''
                              : 'gap-4'
                          }
                          
                          `}
                        >

                          {/* ICON */}
                          <div
                            className={`
                            
                            w-12
                            h-12

                            rounded-2xl

                            flex
                            items-center
                            justify-center

                            ${
                              isActive
                                ? 'bg-black/10'
                                : 'bg-[#0F172A]'
                            }
                            
                            `}
                          >

                            <Icon
                              size={22}
                              className={
                                isActive
                                  ? 'text-black'
                                  : 'text-slate-300'
                              }
                            />

                          </div>

                          {/* TEXT */}
                          {!collapsed && (

                            <span
                              className={`
                              
                              text-[15px]
                              font-semibold

                              ${
                                isActive
                                  ? 'text-black'
                                  : 'text-slate-200'
                              }
                              
                              `}
                            >
                              {menu.title}
                            </span>

                          )}

                        </div>

                      </>

                    )}

                  </NavLink>

                </motion.div>

              )
            })}

          </div>

          {/* SPACER */}
          <div className='flex-1' />

          {/* =========================
              FOOTER
          ========================== */}

          {!collapsed && (

            <div
              className='
              pt-5
              mt-6

              border-t
              border-white/10
              '
            >

              <div
                className='
                rounded-2xl

                bg-white/[0.03]

                border
                border-white/10

                p-4
                '
              >

                <p className='text-slate-500 text-sm'>
                  Judiciary System
                </p>

                <div className='flex items-center gap-2 mt-2'>

                  <div
                    className='
                    w-2.5
                    h-2.5

                    rounded-full

                    bg-green-400
                    animate-pulse
                    '
                  />

                  <span className='text-green-400 text-sm font-medium'>
                    Active & Secure
                  </span>

                </div>

              </div>

            </div>

          )}

        </div>

      </motion.aside>

      {/* =========================
          MOBILE SIDEBAR
      ========================== */}

      <AnimatePresence>

        {mobileOpen && (

          <>

            {/* OVERLAY */}
            <motion.div

              initial={{
                opacity: 0,
              }}

              animate={{
                opacity: 1,
              }}

              exit={{
                opacity: 0,
              }}

              onClick={() =>
                setMobileOpen(false)
              }

              className='
              xl:hidden

              fixed
              inset-0

              bg-black/60

              z-[60]
              '
            />

            {/* SIDEBAR */}
            <motion.div

              initial={{
                x: '-100%',
              }}

              animate={{
                x: 0,
              }}

              exit={{
                x: '-100%',
              }}

              transition={{
                duration: 0.3,
              }}

              className='
              xl:hidden

              fixed
              top-0
              left-0

              z-[70]

              w-[290px]
              max-w-[85vw]

              h-screen

              bg-[#020817]

              border-r
              border-white/10

              p-5
              '
            >

              {/* TOP */}
              <div
                className='
                flex
                items-center
                justify-between

                mb-8
                '
              >

                <div className='flex items-center gap-3'>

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

                    <Gavel
                      size={24}
                      className='text-black'
                    />

                  </div>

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

                </div>

                <button

                  onClick={() =>
                    setMobileOpen(false)
                  }

                  className='
                  w-10
                  h-10

                  rounded-xl

                  bg-white/[0.04]

                  border
                  border-white/10

                  flex
                  items-center
                  justify-center

                  text-white
                  '
                >

                  <ChevronLeft size={18} />

                </button>

              </div>

              {/* MENUS */}
              <div className='flex flex-col gap-3'>

                {menus.map((menu) => {

                  const Icon = menu.icon

                  return (

                    <NavLink
                      key={menu.path}

                      to={menu.path}

                      onClick={() =>
                        setMobileOpen(false)
                      }

                      className={({ isActive }) => `
                      
                      flex
                      items-center
                      gap-4

                      rounded-[20px]

                      px-4
                      py-4

                      transition-all

                      ${
                        isActive
                          ? `
                          bg-gradient-to-r
                          from-[#C89B3C]
                          to-[#FF9933]

                          text-black
                          `
                          : `
                          bg-white/[0.03]

                          border
                          border-white/5

                          text-slate-300
                          `
                      }
                      
                      `}
                    >

                      <div
                        className='
                        w-11
                        h-11

                        rounded-xl

                        bg-black/10

                        flex
                        items-center
                        justify-center
                        '
                      >

                        <Icon size={20} />

                      </div>

                      <span className='font-medium'>
                        {menu.title}
                      </span>

                    </NavLink>

                  )
                })}

              </div>

            </motion.div>

          </>

        )}

      </AnimatePresence>

    </>

  )

}