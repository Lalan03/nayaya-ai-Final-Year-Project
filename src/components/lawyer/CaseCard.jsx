import {
  Scale,
  CalendarDays,
  FolderOpen,
  ShieldCheck,
  Sparkles,
  Building2,
  ChevronRight,
  Clock3,
  CheckCircle2,
  AlertTriangle,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function CaseCard({
  title,
  caseNo,
  court,
  status,
  hearingDate,
}) {

  const statusStyles = {

    Open: {
      bg: 'bg-green-500/10',
      border: 'border-green-500/20',
      text: 'text-green-400',
      icon: <CheckCircle2 size={14} />,
    },

    Pending: {
      bg: 'bg-yellow-500/10',
      border: 'border-yellow-500/20',
      text: 'text-yellow-400',
      icon: <Clock3 size={14} />,
    },

    Closed: {
      bg: 'bg-red-500/10',
      border: 'border-red-500/20',
      text: 'text-red-400',
      icon: <AlertTriangle size={14} />,
    },

  }

  const currentStatus =
    statusStyles[status] ||
    statusStyles.Pending

  return (

    <motion.div
      whileHover={{
        y: -6,
        scale: 1.01,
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

        <div className='absolute top-[-100px] right-[-70px] w-[260px] h-[260px] bg-yellow-500/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700' />

      </div>

      {/* GRID */}
      <div className='absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:40px_40px]' />

      {/* CONTENT */}
      <div className='relative z-10'>

        {/* TOP */}
        <div className='flex items-start justify-between gap-5'>

          {/* LEFT */}
          <div className='flex gap-4'>

            {/* ICON */}
            <div
              className='
              w-16
              h-16
              rounded-[26px]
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

              <Scale size={30} />

            </div>

            {/* INFO */}
            <div>

              <h2 className='text-2xl font-bold text-white leading-8'>

                {title}

              </h2>

              <p className='text-slate-400 mt-3 text-[15px]'>

                Case No:
                <span className='text-white font-medium ml-2'>
                  {caseNo}
                </span>

              </p>

            </div>

          </div>

          {/* STATUS */}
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
            font-semibold

            ${currentStatus.bg}
            ${currentStatus.border}
            ${currentStatus.text}
            `}
          >

            {currentStatus.icon}

            {status}

          </div>

        </div>

        {/* INFO SECTION */}
        <div className='mt-8 space-y-5'>

          {/* COURT */}
          <div
            className='
            flex
            items-center
            justify-between
            rounded-[24px]
            border
            border-white/10
            bg-white/[0.03]
            p-4
            '
          >

            <div className='flex items-center gap-4'>

              <div
                className='
                w-12
                h-12
                rounded-2xl
                bg-yellow-500/10
                border
                border-yellow-500/20
                flex
                items-center
                justify-center
                text-yellow-400
                '
              >

                <Building2 size={22} />

              </div>

              <div>

                <p className='text-slate-500 text-xs'>
                  Court
                </p>

                <p className='text-white font-semibold mt-1'>
                  {court}
                </p>

              </div>

            </div>

            <ChevronRight
              size={18}
              className='text-slate-500'
            />

          </div>

          {/* HEARING */}
          <div
            className='
            flex
            items-center
            justify-between
            rounded-[24px]
            border
            border-white/10
            bg-white/[0.03]
            p-4
            '
          >

            <div className='flex items-center gap-4'>

              <div
                className='
                w-12
                h-12
                rounded-2xl
                bg-orange-500/10
                border
                border-orange-500/20
                flex
                items-center
                justify-center
                text-orange-400
                '
              >

                <CalendarDays size={22} />

              </div>

              <div>

                <p className='text-slate-500 text-xs'>
                  Hearing Date
                </p>

                <p className='text-white font-semibold mt-1'>
                  {hearingDate}
                </p>

              </div>

            </div>

            <ChevronRight
              size={18}
              className='text-slate-500'
            />

          </div>

        </div>

        {/* SECURITY BAR */}
        <div
          className='
          mt-7
          flex
          items-center
          gap-4
          rounded-[24px]
          border
          border-green-500/20
          bg-green-500/10
          p-4
          '
        >

          <div
            className='
            w-12
            h-12
            rounded-2xl
            bg-green-500/20
            flex
            items-center
            justify-center
            text-green-400
            '
          >

            <ShieldCheck size={24} />

          </div>

          <div>

            <p className='text-green-400 font-semibold text-sm'>
              AI Case Tracking Enabled
            </p>

            <p className='text-slate-500 text-xs mt-1'>
              Judiciary workflow monitoring active
            </p>

          </div>

        </div>

        {/* FOOTER */}
        <div className='mt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-5'>

          {/* BUTTON */}
          <motion.button
            whileHover={{
              scale: 1.03,
            }}
            whileTap={{
              scale: 0.96,
            }}
            className='
            flex
            items-center
            gap-3
            h-14
            px-6
            rounded-2xl
            bg-gradient-to-r
            from-yellow-500
            to-orange-400
            text-black
            font-bold
            shadow-[0_10px_35px_rgba(251,191,36,0.25)]
            '
          >

            <FolderOpen size={20} />

            Open Case

          </motion.button>

          {/* TAG */}
          <div
            className='
            flex
            items-center
            gap-2
            px-5
            py-3
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            text-sm
            text-slate-400
            '
          >

            <Sparkles
              size={16}
              className='text-yellow-400'
            />

            AI Tracked

          </div>

        </div>

      </div>

    </motion.div>

  )
}