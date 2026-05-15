import { motion } from 'framer-motion'

import {
  TrendingUp,
  TrendingDown,
  Sparkles,
} from 'lucide-react'

export default function StatCard({
  title,
  value,
  icon,
  growth,
  trend = 'up',
}) {

  const isPositive =
    trend === 'up'

  return (

    <motion.div
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.25,
      }}
      className='
      group
      relative
      overflow-hidden

      rounded-[34px]

      border
      border-white/10

      bg-[#0B1120]/80

      backdrop-blur-3xl

      shadow-[0_15px_60px_rgba(0,0,0,0.35)]

      p-6
      '
    >

      {/* BACKGROUND GLOW */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>

        <div
          className='
          absolute
          top-[-90px]
          right-[-50px]

          w-[220px]
          h-[220px]

          bg-yellow-500/10

          blur-3xl
          rounded-full

          opacity-0
          group-hover:opacity-100

          transition-all
          duration-700
          '
        />

      </div>

      {/* GRID */}
      <div
        className='
        absolute
        inset-0

        opacity-[0.03]

        bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)]

        bg-[size:40px_40px]

        pointer-events-none
        '
      />

      {/* CONTENT */}
      <div className='relative z-10'>

        {/* TOP */}
        <div className='flex items-start justify-between gap-4'>

          {/* LEFT */}
          <div>

            {/* TITLE */}
            <div className='flex items-center gap-2'>

              <p className='text-slate-400 text-sm font-medium tracking-wide'>

                {title}

              </p>

              <Sparkles
                size={14}
                className='text-yellow-400'
              />

            </div>

            {/* VALUE */}
            <motion.h2
              initial={{
                opacity: 0,
                y: 12,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                duration: 0.5,
              }}
              className='
              text-5xl
              md:text-6xl

              font-black

              text-white

              mt-5

              tracking-tight
              '
            >

              {value}

            </motion.h2>

          </div>

          {/* ICON */}
          <div
            className='
            relative

            w-16
            h-16

            rounded-[24px]

            bg-gradient-to-r
            from-yellow-500
            to-orange-400

            flex
            items-center
            justify-center

            text-black

            shadow-[0_0_35px_rgba(251,191,36,0.3)]

            shrink-0
            '
          >

            {/* Glow */}
            <div
              className='
              absolute
              inset-0

              rounded-[24px]

              bg-yellow-400/20

              blur-xl
              '
            />

            <div className='relative z-10'>

              {icon}

            </div>

          </div>

        </div>

        {/* DIVIDER */}
        <div className='mt-7 h-px bg-white/10' />

        {/* FOOTER */}
        <div className='mt-5 flex items-center justify-between gap-4'>

          {/* GROWTH */}
          <div
            className={`
              flex
              items-center
              gap-2

              px-4
              py-2

              rounded-full

              border

              text-sm
              font-bold

              ${
                isPositive
                  ? `
                    bg-green-500/10
                    border-green-500/20
                    text-green-400
                  `
                  : `
                    bg-red-500/10
                    border-red-500/20
                    text-red-400
                  `
              }
            `}
          >

            {isPositive ? (
              <TrendingUp size={16} />
            ) : (
              <TrendingDown size={16} />
            )}

            {isPositive ? '+' : '-'}
            {growth}%

          </div>

          {/* PERIOD */}
          <div className='text-slate-500 text-sm font-medium'>

            This Month

          </div>

        </div>

      </div>

    </motion.div>
  )
}