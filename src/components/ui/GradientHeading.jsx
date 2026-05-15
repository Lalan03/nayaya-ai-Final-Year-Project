import { motion } from 'framer-motion'

import {
  Sparkles,
  ShieldCheck,
} from 'lucide-react'

export default function GradientHeading({
  title,
  subtitle,
  center = false,
  badge = 'AI Powered Judiciary Platform',
}) {

  return (

    <div
      className={`
        relative
        overflow-hidden

        ${
          center
            ? 'text-center'
            : ''
        }
      `}
    >

      {/* GLOW EFFECTS */}
      <div className='absolute inset-0 pointer-events-none overflow-hidden'>

        <div
          className='
          absolute
          top-[-120px]
          left-[-80px]
          w-[260px]
          h-[260px]
          bg-yellow-500/10
          blur-3xl
          rounded-full
          '
        />

        <div
          className='
          absolute
          top-[-80px]
          right-[-60px]
          w-[220px]
          h-[220px]
          bg-orange-500/10
          blur-3xl
          rounded-full
          '
        />

      </div>

      {/* CONTENT */}
      <div className='relative z-10'>

        {/* BADGE */}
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
            duration: 0.4,
          }}
          className={`
            inline-flex
            items-center
            gap-3

            px-5
            py-3

            rounded-full

            border
            border-yellow-500/20

            bg-yellow-500/10

            text-yellow-400
            text-sm
            font-semibold

            backdrop-blur-xl

            mb-6
          `}
        >

          <ShieldCheck size={16} />

          {badge}

          <Sparkles size={15} />

        </motion.div>

        {/* TITLE */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 35,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.6,
          }}
          className='
            relative

            text-5xl
            md:text-7xl

            font-black

            leading-[1.1]

            tracking-tight
          '
        >

          {/* MAIN GRADIENT */}
          <span
            className='
            bg-gradient-to-r
            from-yellow-400
            via-orange-300
            to-yellow-500

            bg-clip-text
            text-transparent
            '
          >

            {title}

          </span>

          {/* SHADOW TEXT */}
          <span
            className='
            absolute
            inset-0

            bg-gradient-to-r
            from-yellow-500/10
            to-orange-500/10

            blur-2xl
            opacity-60

            -z-10
            '
          >

            {title}

          </span>

        </motion.h1>

        {/* SUBTITLE */}
        {subtitle && (

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.7,
            }}
            className={`
              ${
                center
                  ? 'mx-auto'
                  : ''
              }

              max-w-4xl
            `}
          >

            <p
              className='
              mt-6

              text-slate-400

              text-lg
              md:text-xl

              leading-9

              font-medium
              '
            >

              {subtitle}

            </p>

          </motion.div>

        )}

        {/* BOTTOM LINE */}
        <motion.div
          initial={{
            width: 0,
          }}
          animate={{
            width: center
              ? '180px'
              : '140px',
          }}
          transition={{
            duration: 0.8,
          }}
          className={`
            h-[4px]

            rounded-full

            bg-gradient-to-r
            from-yellow-500
            to-orange-400

            mt-8

            ${
              center
                ? 'mx-auto'
                : ''
            }
          `}
        />

      </div>

    </div>
  )
}