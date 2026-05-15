import CourtBackground from '../components/common/CourtBackground'

import { Scale, ShieldCheck } from 'lucide-react'

import { motion } from 'framer-motion'

export default function AuthLayout({
  children,
}) {

  return (

    <div
      className='
      relative

      min-h-screen

      overflow-hidden

      bg-[#030712]

      text-white
      '
    >

      {/* BACKGROUND */}
      <CourtBackground />

      {/* GRID OVERLAY */}
      <div
        className='
        absolute
        inset-0

        opacity-[0.03]

        bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)]

        bg-[size:45px_45px]
        '
      />

      {/* TOP BAR */}
      <div
        className='
        absolute
        top-0
        left-0
        right-0

        z-20

        px-6
        md:px-10
        py-6
        '
      >

        <div className='flex items-center justify-between'>

          {/* LOGO */}
          <motion.div
            initial={{
              opacity: 0,
              y: -15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.5,
            }}
            className='flex items-center gap-4'
          >

            {/* ICON */}
            <div
              className='
              w-14
              h-14

              rounded-[22px]

              bg-gradient-to-r
              from-yellow-500
              to-orange-400

              flex
              items-center
              justify-center

              text-black

              shadow-[0_0_35px_rgba(251,191,36,0.35)]
              '
            >

              <Scale size={28} />

            </div>

            {/* TEXT */}
            <div>

              <h1
                className='
                text-2xl
                font-black

                bg-gradient-to-r
                from-yellow-400
                to-orange-300

                bg-clip-text
                text-transparent
                '
              >

                Nyaya AI

              </h1>

              <p className='text-slate-500 text-sm mt-1'>

                Digital Judiciary Platform

              </p>

            </div>

          </motion.div>

          {/* BADGE */}
          <motion.div
            initial={{
              opacity: 0,
              y: -15,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.6,
            }}
            className='hidden md:flex items-center gap-3'
          >

            <div
              className='
              flex
              items-center
              gap-3

              px-5
              py-3

              rounded-full

              border
              border-green-500/20

              bg-green-500/10

              backdrop-blur-xl
              '
            >

              <ShieldCheck
                size={18}
                className='text-green-400'
              />

              <span className='text-green-400 text-sm font-semibold'>

                Secure Judiciary Access

              </span>

            </div>

          </motion.div>

        </div>

      </div>

      {/* MAIN CONTENT */}
      <div
        className='
        relative
        z-10

        flex
        items-center
        justify-center

        min-h-screen

        px-4
        md:px-8

        py-24
        '
      >

        {/* SIDE GLOW */}
        <div
          className='
          absolute
          top-1/2
          left-[-150px]

          -translate-y-1/2

          w-[350px]
          h-[350px]

          bg-yellow-500/10

          blur-3xl
          rounded-full
          '
        />

        {/* SIDE GLOW */}
        <div
          className='
          absolute
          top-1/2
          right-[-150px]

          -translate-y-1/2

          w-[350px]
          h-[350px]

          bg-orange-500/10

          blur-3xl
          rounded-full
          '
        />

        {/* CARD WRAPPER */}
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.96,
            y: 25,
          }}
          animate={{
            opacity: 1,
            scale: 1,
            y: 0,
          }}
          transition={{
            duration: 0.5,
          }}
          className='
          relative

          w-full
          max-w-7xl

          flex
          items-center
          justify-center
          '
        >

          {children}

        </motion.div>

      </div>

      {/* FOOTER */}
      <div
        className='
        absolute
        bottom-0
        left-0
        right-0

        z-20

        px-6
        py-5

        border-t
        border-white/5

        bg-black/10
        backdrop-blur-xl
        '
      >

        <div
          className='
          flex
          flex-col
          md:flex-row

          items-center
          justify-between

          gap-3
          '
        >

          <p className='text-slate-500 text-sm'>

            © 2026 Nyaya AI — Secure Digital Judiciary Platform

          </p>

          <div className='flex items-center gap-6 text-sm text-slate-500'>

            <span className='hover:text-white transition cursor-pointer'>

              Privacy Policy

            </span>

            <span className='hover:text-white transition cursor-pointer'>

              Terms & Conditions

            </span>

          </div>

        </div>

      </div>

    </div>
  )
}