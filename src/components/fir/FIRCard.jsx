import {
  CalendarDays,
  FileText,
  Eye,
  ShieldCheck,
  AlertTriangle,
  Clock3,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function FIRCard({
  title,
  date,
  status,
  complainant,
  onView,
}) {

  const statusStyles = {

    Approved: {
      bg: 'bg-green-500/10',
      text: 'text-green-400',
      border: 'border-green-500/20',
      icon: <ShieldCheck size={12} />,
    },

    Pending: {
      bg: 'bg-yellow-500/10',
      text: 'text-yellow-400',
      border: 'border-yellow-500/20',
      icon: <Clock3 size={12} />,
    },

    Rejected: {
      bg: 'bg-red-500/10',
      text: 'text-red-400',
      border: 'border-red-500/20',
      icon: <AlertTriangle size={12} />,
    },

  }

  const currentStatus =
    statusStyles[status] ||
    statusStyles.Pending

  return (

    <motion.div

      whileHover={{
        y: -2,
      }}

      transition={{
        duration: 0.2,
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

        {/* TOP */}
        <div className='flex items-start justify-between gap-4'>

          {/* LEFT */}
          <div className='flex gap-3'>

            {/* ICON */}
            <div
              className='
              w-12
              h-12

              rounded-2xl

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

              <FileText size={18} />

            </div>

            {/* INFO */}
            <div>

              <h2 className='text-white text-[17px] font-semibold'>

                {title}

              </h2>

              <p className='text-slate-500 text-xs mt-1'>

                Complainant:
                <span className='text-slate-300 ml-1'>
                  {complainant}
                </span>

              </p>

            </div>

          </div>

          {/* STATUS */}
          <div
            className={`
            flex
            items-center
            gap-1.5

            px-2.5
            py-1.5

            rounded-full

            border

            text-[11px]
            font-semibold

            whitespace-nowrap

            ${currentStatus.bg}
            ${currentStatus.text}
            ${currentStatus.border}
            `}
          >

            {currentStatus.icon}

            {status}

          </div>

        </div>

        {/* DATE */}
        <div className='flex items-center gap-3 mt-4'>

          <div
            className='
            w-9
            h-9

            rounded-xl

            bg-white/[0.03]

            border
            border-white/[0.06]

            flex
            items-center
            justify-center

            text-slate-400
            '
          >

            <CalendarDays size={14} />

          </div>

          <div>

            <p className='text-slate-500 text-[11px]'>
              Registration Date
            </p>

            <p className='text-white text-sm mt-0.5'>
              {date}
            </p>

          </div>

        </div>

        {/* SUMMARY */}
        <div
          className='
          mt-4

          rounded-[18px]

          border
          border-white/[0.06]

          bg-white/[0.03]

          p-3.5
          '
        >

          {/* HEADER */}
          <div className='flex items-center gap-3 mb-3'>

            <div
              className='
              w-9
              h-9

              rounded-xl

              bg-yellow-500/10

              border
              border-yellow-500/20

              flex
              items-center
              justify-center

              text-yellow-400
              '
            >

              <FileText size={14} />

            </div>

            <div>

              <h3 className='text-white text-sm font-semibold'>
                FIR Summary
              </h3>

              <p className='text-slate-500 text-[11px] mt-0.5'>
                AI generated overview
              </p>

            </div>

          </div>

          {/* TEXT */}
          <p className='text-slate-400 text-sm leading-7'>

            FIR registered regarding legal dispute,
            investigation, and judiciary proceedings.

          </p>

        </div>

        {/* FOOTER */}
        <div className='flex items-center justify-between gap-3 mt-4'>

          {/* BUTTON */}
          <motion.button

            whileHover={{
              scale: 1.01,
            }}

            whileTap={{
              scale: 0.96,
            }}

            onClick={onView}

            className='
            h-10

            px-4

            rounded-xl

            bg-gradient-to-r
            from-yellow-500
            to-orange-400

            text-black

            text-sm
            font-semibold

            flex
            items-center
            gap-2
            '
          >

            <Eye size={14} />

            View

          </motion.button>

          {/* ID */}
          <div
            className='
            px-3
            py-2

            rounded-xl

            border
            border-white/[0.06]

            bg-white/[0.03]

            text-[11px]
            text-slate-400
            '
          >

            FIR ID:
            <span className='text-yellow-400 font-semibold ml-1'>
              #NYA2026
            </span>

          </div>

        </div>

      </div>

    </motion.div>

  )

}