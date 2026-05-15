import { motion } from 'framer-motion'

export default function GlassCard({
  children,
  className = '',
  hover = true,
  glow = true,
  padding = 'p-6',
}) {

  return (

    <motion.div
      whileHover={
        hover
          ? {
              y: -5,
              scale: 1.01,
            }
          : {}
      }
      transition={{
        duration: 0.25,
      }}
      className={`
        group
        relative
        overflow-hidden

        rounded-[34px]

        border
        border-white/10

        bg-[#0B1120]/70

        backdrop-blur-3xl

        shadow-[0_15px_60px_rgba(0,0,0,0.35)]

        ${padding}

        ${className}
      `}
    >

      {/* TOP GLOW */}
      {glow && (

        <div
          className='
          absolute
          top-[-100px]
          right-[-60px]
          w-[260px]
          h-[260px]
          bg-yellow-500/10
          blur-3xl
          rounded-full
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-700
          pointer-events-none
          '
        />

      )}

      {/* BOTTOM GLOW */}
      {glow && (

        <div
          className='
          absolute
          bottom-[-120px]
          left-[-80px]
          w-[240px]
          h-[240px]
          bg-orange-500/10
          blur-3xl
          rounded-full
          opacity-0
          group-hover:opacity-100
          transition-all
          duration-700
          pointer-events-none
          '
        />

      )}

      {/* GRID OVERLAY */}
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

      {/* BORDER SHINE */}
      <div
        className='
        absolute
        inset-0
        rounded-[34px]
        border
        border-white/[0.03]
        pointer-events-none
        '
      />

      {/* CONTENT */}
      <div className='relative z-10'>

        {children}

      </div>

    </motion.div>
  )
}