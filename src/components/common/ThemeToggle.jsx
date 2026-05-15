import {
  Moon,
  Sun,
  Sparkles,
} from 'lucide-react'

import {
  motion,
  AnimatePresence,
} from 'framer-motion'

import {
  useEffect,
  useState,
} from 'react'

export default function ThemeToggle() {

  const [darkMode, setDarkMode] =
    useState(() => {

      const savedTheme =
        localStorage.getItem('theme')

      return savedTheme
        ? savedTheme === 'dark'
        : true
    })

  /* APPLY THEME */
  useEffect(() => {

    if (darkMode) {

      document.documentElement.classList.add(
        'dark'
      )

      localStorage.setItem(
        'theme',
        'dark'
      )

    } else {

      document.documentElement.classList.remove(
        'dark'
      )

      localStorage.setItem(
        'theme',
        'light'
      )

    }

  }, [darkMode])

  return (

    <motion.button
      whileHover={{
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.92,
      }}
      onClick={() =>
        setDarkMode(!darkMode)
      }
      className={`
      
      group
      relative
      overflow-hidden
      w-[72px]
      h-[42px]
      rounded-full
      border
      backdrop-blur-2xl
      transition-all
      duration-500
      shadow-[0_8px_30px_rgba(0,0,0,0.18)]

      ${
        darkMode
          ? `
            bg-[#0F172A]/90
            border-white/10
          `
          : `
            bg-white/90
            border-black/10
          `
      }
      `}
    >

      {/* BACKGROUND GLOW */}
      <div className='absolute inset-0 overflow-hidden'>

        <div
          className={`
          absolute
          top-[-20px]
          ${
            darkMode
              ? 'left-[-10px]'
              : 'right-[-10px]'
          }
          w-16
          h-16
          rounded-full
          blur-2xl
          transition-all
          duration-700

          ${
            darkMode
              ? 'bg-yellow-500/20'
              : 'bg-orange-400/20'
          }
          `}
        />

      </div>

      {/* TRACK */}
      <div className='relative z-10 flex items-center justify-between h-full px-3'>

        {/* SUN */}
        <Sun
          size={16}
          className={`
          transition-all
          duration-500

          ${
            darkMode
              ? 'text-slate-500'
              : 'text-orange-500'
          }
          `}
        />

        {/* MOON */}
        <Moon
          size={16}
          className={`
          transition-all
          duration-500

          ${
            darkMode
              ? 'text-yellow-400'
              : 'text-slate-400'
          }
          `}
        />

      </div>

      {/* SLIDER */}
      <motion.div
        layout
        transition={{
          type: 'spring',
          stiffness: 500,
          damping: 30,
        }}
        className={`
        absolute
        top-[4px]
        ${
          darkMode
            ? 'translate-x-[34px]'
            : 'translate-x-[4px]'
        }
        w-[34px]
        h-[34px]
        rounded-full
        flex
        items-center
        justify-center
        shadow-[0_5px_20px_rgba(0,0,0,0.25)]
        transition-all
        duration-500

        ${
          darkMode
            ? `
              bg-gradient-to-r
              from-yellow-400
              to-orange-400
            `
            : `
              bg-gradient-to-r
              from-slate-100
              to-white
            `
        }
        `}
      >

        <AnimatePresence mode='wait'>

          {darkMode ? (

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
              transition={{
                duration: 0.2,
              }}
            >

              <Moon
                size={16}
                className='text-black'
              />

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
              transition={{
                duration: 0.2,
              }}
            >

              <Sun
                size={16}
                className='text-orange-500'
              />

            </motion.div>

          )}

        </AnimatePresence>

      </motion.div>

      {/* SPARKLE */}
      <motion.div
        animate={{
          opacity: [0.3, 1, 0.3],
          scale: [1, 1.2, 1],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className='absolute top-1 right-1 text-yellow-300'
      >

        <Sparkles size={10} />

      </motion.div>

    </motion.button>

  )
}