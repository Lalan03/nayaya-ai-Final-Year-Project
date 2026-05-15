import { NavLink } from 'react-router-dom'

import {
  Home,
  MessageSquare,
  Scale,
  FileText,
  User,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function MobileNav() {

  const navItems = [
    {
      path: '/dashboard',
      icon: Home,
      label: 'Home',
    },
    {
      path: '/assistant',
      icon: MessageSquare,
      label: 'AI',
    },
    {
      path: '/judge',
      icon: Scale,
      label: 'Judge',
    },
    {
      path: '/fir',
      icon: FileText,
      label: 'FIR',
    },
    {
      path: '/profile',
      icon: User,
      label: 'Profile',
    },
  ]

  return (

    <div
      className='
      md:hidden
      fixed
      bottom-4
      left-1/2
      -translate-x-1/2
      z-[999]
      w-[95%]
      max-w-md
      '
    >

      {/* CONTAINER */}
      <div
        className='
        relative
        overflow-hidden
        rounded-[30px]
        border
        border-white/10
        bg-[#0B1120]/90
        backdrop-blur-3xl
        shadow-[0_10px_60px_rgba(0,0,0,0.45)]
        '
      >

        {/* GLOW */}
        <div className='absolute inset-0 overflow-hidden pointer-events-none'>

          <div className='absolute top-[-40px] left-[-20px] w-32 h-32 bg-yellow-500/10 blur-3xl rounded-full' />

          <div className='absolute bottom-[-40px] right-[-20px] w-32 h-32 bg-orange-500/10 blur-3xl rounded-full' />

        </div>

        {/* NAV ITEMS */}
        <div className='relative z-10 flex items-center justify-between px-2 py-2'>

          {navItems.map((item, index) => {

            const Icon = item.icon

            return (

              <NavLink
                key={index}
                to={item.path}
                className={({ isActive }) => `
                  
                  relative
                  flex
                  flex-col
                  items-center
                  justify-center
                  gap-1
                  py-3
                  px-4
                  rounded-2xl
                  transition-all
                  duration-300
                  min-w-[62px]

                  ${
                    isActive
                      ? 'text-black'
                      : 'text-slate-400 hover:text-white'
                  }
                `}
              >

                {({ isActive }) => (

                  <>
                    {/* ACTIVE BACKGROUND */}
                    {isActive && (

                      <motion.div
                        layoutId='mobile-nav-active'
                        className='absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-500 to-orange-400 shadow-[0_0_30px_rgba(251,191,36,0.35)]'
                        transition={{
                          type: 'spring',
                          stiffness: 300,
                          damping: 25,
                        }}
                      />

                    )}

                    {/* ICON */}
                    <div className='relative z-10'>

                      <Icon size={22} />

                    </div>

                    {/* LABEL */}
                    <span
                      className='
                      relative
                      z-10
                      text-[11px]
                      font-semibold
                      tracking-wide
                      '
                    >

                      {item.label}

                    </span>
                  </>

                )}

              </NavLink>

            )
          })}

        </div>

      </div>

    </div>

  )
}