import {
  AlertTriangle,
  ShieldAlert,
  FileWarning,
  Scale,
  Sparkles,
  Clock3,
  CheckCircle2,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function RebuttalPanel() {

  const rebuttals = [
    {
      title: 'Witness Conflict',
      severity: 'High',
      description:
        'Statement mismatch detected.',
      icon: AlertTriangle,
      color: 'red',
    },

    {
      title: 'Missing Document',
      severity: 'Medium',
      description:
        'Agreement attachment unavailable.',
      icon: FileWarning,
      color: 'yellow',
    },

    {
      title: 'Timeline Issue',
      severity: 'Moderate',
      description:
        'Incident timing differs from records.',
      icon: Clock3,
      color: 'orange',
    },
  ]

  const getColor = (color) => {

    if (color === 'red') {

      return {
        bg: 'bg-red-500/10',
        border: 'border-red-500/20',
        text: 'text-red-400',
      }

    }

    if (color === 'yellow') {

      return {
        bg: 'bg-yellow-500/10',
        border: 'border-yellow-500/20',
        text: 'text-yellow-400',
      }

    }

    return {
      bg: 'bg-orange-500/10',
      border: 'border-orange-500/20',
      text: 'text-orange-400',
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
      <div className='absolute top-[-80px] right-[-60px] w-[180px] h-[180px] bg-red-500/10 blur-3xl rounded-full pointer-events-none' />

      <div className='relative z-10'>

        {/* HEADER */}
        <div className='flex items-center justify-between mb-5'>

          {/* LEFT */}
          <div className='flex items-center gap-3'>

            {/* ICON */}
            <div
              className='
              w-11
              h-11

              rounded-2xl

              bg-gradient-to-r
              from-red-500
              to-orange-400

              flex
              items-center
              justify-center

              text-white
              '
            >

              <ShieldAlert size={18} />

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

                Rebuttals

                <Sparkles
                  size={13}
                  className='text-yellow-400'
                />

              </h2>

              <p className='text-slate-500 text-xs mt-1'>
                AI contradiction analysis
              </p>

            </div>

          </div>

          {/* STATUS */}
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
            border-red-500/20

            bg-red-500/10

            text-red-400

            text-[11px]
            font-semibold
            '
          >

            <AlertTriangle size={12} />

            Issues Found

          </div>

        </div>

        {/* LIST */}
        <div className='space-y-3'>

          {rebuttals.map((item, index) => {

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
                <div className='flex items-start justify-between gap-3'>

                  {/* LEFT */}
                  <div className='flex items-start gap-3'>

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

                      shrink-0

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

                      <p className='text-slate-500 text-xs leading-6 mt-1'>
                        {item.description}
                      </p>

                    </div>

                  </div>

                  {/* BADGE */}
                  <div
                    className={`
                    px-2.5
                    py-1.5

                    rounded-full

                    border

                    text-[10px]
                    font-semibold

                    whitespace-nowrap

                    ${styles.bg}
                    ${styles.border}
                    ${styles.text}
                    `}
                  >

                    {item.severity}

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
                Witness conflicts and missing records may weaken the respondent’s legal position during judiciary review.
              </p>

              {/* FOOTER */}
              <div className='flex items-center gap-2 mt-3 text-green-400 text-[11px] font-semibold'>

                <CheckCircle2 size={12} />

                Analysis completed

              </div>

            </div>

          </div>

        </div>

      </div>

    </motion.div>

  )

}