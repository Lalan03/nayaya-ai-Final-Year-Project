import {
  ShieldCheck,
  FileText,
  AlertTriangle,
  CheckCircle2,
  Sparkles,
  Scale,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function EvidenceWeight() {

  const evidences = [
    {
      title: 'Contract',
      strength: 'Strong',
      percentage: 92,
      color: 'green',
      icon: FileText,
    },

    {
      title: 'Emails',
      strength: 'Medium',
      percentage: 68,
      color: 'yellow',
      icon: FileText,
    },

    {
      title: 'Witness',
      strength: 'Weak',
      percentage: 30,
      color: 'red',
      icon: AlertTriangle,
    },
  ]

  const getColor = (color) => {

    if (color === 'green') {

      return {
        bg: 'bg-green-500/10',
        border: 'border-green-500/20',
        text: 'text-green-400',
        progress:
          'from-green-400 to-green-500',
      }

    }

    if (color === 'yellow') {

      return {
        bg: 'bg-yellow-500/10',
        border: 'border-yellow-500/20',
        text: 'text-yellow-400',
        progress:
          'from-yellow-400 to-orange-400',
      }

    }

    return {
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      text: 'text-red-400',
      progress:
        'from-red-400 to-red-500',
    }

  }

  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 10,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      className='
      relative

      overflow-hidden

      rounded-[22px]

      border
      border-white/[0.06]

      bg-[#081120]/95

      backdrop-blur-2xl

      p-4
      '
    >

      {/* GLOW */}
      <div className='absolute top-[-80px] right-[-60px] w-[180px] h-[180px] bg-yellow-500/10 blur-3xl rounded-full pointer-events-none' />

      <div className='relative z-10'>

        {/* HEADER */}
        <div className='flex items-center justify-between mb-5'>

          <div className='flex items-center gap-3'>

            {/* ICON */}
            <div
              className='
              w-11
              h-11

              rounded-2xl

              bg-gradient-to-r
              from-yellow-500
              to-orange-400

              flex
              items-center
              justify-center

              text-black
              '
            >

              <ShieldCheck size={18} />

            </div>

            {/* TEXT */}
            <div>

              <h2
                className='
                text-[18px]
                font-bold

                text-white

                flex
                items-center
                gap-2
                '
              >

                Evidence

                <Sparkles
                  size={13}
                  className='text-yellow-400'
                />

              </h2>

              <p className='text-slate-500 text-xs mt-1'>
                AI reliability
              </p>

            </div>

          </div>

          {/* BADGE */}
          <div
            className='
            hidden
            md:flex

            items-center
            gap-2

            px-3
            py-1.5

            rounded-full

            border
            border-green-500/20

            bg-green-500/10

            text-green-400

            text-[11px]
            font-semibold
            '
          >

            <CheckCircle2 size={12} />

            Verified

          </div>

        </div>

        {/* LIST */}
        <div className='space-y-3'>

          {evidences.map((item, index) => {

            const Icon = item.icon

            const styles =
              getColor(item.color)

            return (

              <motion.div
                key={index}

                whileHover={{
                  y: -1,
                }}

                className='
                rounded-[18px]

                border
                border-white/[0.06]

                bg-white/[0.03]

                p-3.5
                '
              >

                {/* TOP */}
                <div className='flex items-center justify-between gap-3'>

                  {/* LEFT */}
                  <div className='flex items-center gap-3'>

                    {/* ICON */}
                    <div
                      className={`
                      w-10
                      h-10

                      rounded-xl

                      flex
                      items-center
                      justify-center

                      border

                      ${styles.bg}
                      ${styles.border}
                      ${styles.text}
                      `}
                    >

                      <Icon size={15} />

                    </div>

                    {/* TEXT */}
                    <div>

                      <h3 className='text-white text-sm font-semibold'>
                        {item.title}
                      </h3>

                      <p className='text-slate-500 text-xs mt-1'>
                        {item.strength}
                      </p>

                    </div>

                  </div>

                  {/* PERCENT */}
                  <div
                    className={`
                    text-sm
                    font-bold

                    ${styles.text}
                    `}
                  >

                    {item.percentage}%

                  </div>

                </div>

                {/* BAR */}
                <div className='mt-3'>

                  <div className='w-full h-2 rounded-full bg-black/30 overflow-hidden'>

                    <motion.div

                      initial={{
                        width: 0,
                      }}

                      animate={{
                        width: `${item.percentage}%`,
                      }}

                      transition={{
                        duration: 0.8,
                      }}

                      className={`
                      h-full
                      rounded-full

                      bg-gradient-to-r
                      ${styles.progress}
                      `}
                    />

                  </div>

                </div>

              </motion.div>

            )

          })}

        </div>

        {/* SUMMARY */}
        <div
          className='
          mt-4

          rounded-[18px]

          border
          border-yellow-500/10

          bg-gradient-to-r
          from-yellow-500/10
          to-orange-500/10

          p-4
          '
        >

          <div className='flex items-start gap-3'>

            {/* ICON */}
            <div
              className='
              w-10
              h-10

              rounded-xl

              bg-gradient-to-r
              from-yellow-500
              to-orange-400

              flex
              items-center
              justify-center

              text-black

              shrink-0
              '
            >

              <Scale size={16} />

            </div>

            {/* TEXT */}
            <div>

              <h3 className='text-white text-sm font-semibold'>
                AI Summary
              </h3>

              <p className='text-slate-400 text-xs leading-6 mt-1'>
                Contract evidence strongly supports the case while witness review is pending.
              </p>

            </div>

          </div>

        </div>

      </div>

    </motion.div>

  )

}