import { motion } from 'framer-motion'

export default function AnimatedButton({
  title,
  icon,
  onClick,
  className = '',
  variant = 'primary',
  fullWidth = false,
  disabled = false,
  loading = false,
}) {

  const variants = {

    primary: `
      bg-gradient-to-r
      from-yellow-500
      to-orange-400
      text-black
      shadow-[0_10px_35px_rgba(251,191,36,0.25)]
      hover:shadow-[0_15px_45px_rgba(251,191,36,0.35)]
    `,

    secondary: `
      bg-white/[0.05]
      border
      border-white/10
      text-white
      hover:border-yellow-500/30
      hover:bg-white/[0.08]
    `,

    success: `
      bg-gradient-to-r
      from-green-500
      to-emerald-400
      text-white
      shadow-[0_10px_35px_rgba(34,197,94,0.25)]
    `,

    danger: `
      bg-gradient-to-r
      from-red-500
      to-rose-400
      text-white
      shadow-[0_10px_35px_rgba(239,68,68,0.25)]
    `,
  }

  return (

    <motion.button
      whileHover={
        !disabled
          ? {
              scale: 1.03,
              y: -2,
            }
          : {}
      }
      whileTap={
        !disabled
          ? {
              scale: 0.97,
            }
          : {}
      }
      transition={{
        duration: 0.2,
      }}
      onClick={onClick}
      disabled={disabled || loading}
      className={`
        group
        relative
        overflow-hidden
        h-14
        px-7
        rounded-2xl
        font-semibold
        flex
        items-center
        justify-center
        gap-3
        transition-all
        duration-300
        backdrop-blur-xl

        ${
          fullWidth
            ? 'w-full'
            : 'w-fit'
        }

        ${
          disabled
            ? `
              opacity-50
              cursor-not-allowed
            `
            : `
              cursor-pointer
            `
        }

        ${
          variants[variant]
        }

        ${className}
      `}
    >

      {/* GLOW EFFECT */}
      <div
        className='
        absolute
        inset-0
        opacity-0
        group-hover:opacity-100
        transition-opacity
        duration-500
        '
      >

        <div
          className='
          absolute
          top-[-40px]
          right-[-20px]
          w-24
          h-24
          bg-white/20
          blur-2xl
          rounded-full
          '
        />

      </div>

      {/* LOADING */}
      {loading ? (

        <div
          className='
          w-5
          h-5
          rounded-full
          border-2
          border-current
          border-t-transparent
          animate-spin
          '
        />

      ) : (

        icon && (
          <span className='relative z-10'>
            {icon}
          </span>
        )

      )}

      {/* TITLE */}
      <span className='relative z-10 tracking-wide'>

        {loading
          ? 'Processing...'
          : title}

      </span>

    </motion.button>
  )
}