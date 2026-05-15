import {
  CalendarCheck,
  FileText,
  Scale,
  ShieldCheck,
  Sparkles,
  Clock3,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function Timeline() {

  const events = [
    {
      title: 'FIR Registered',
      date: '12 May 2026',
      status: 'completed',
      description:
        'Digital FIR verified successfully.',
      icon: FileText,
    },

    {
      title: 'Hearing Scheduled',
      date: '15 May 2026',
      status: 'active',
      description:
        'Court hearing assigned officially.',
      icon: CalendarCheck,
    },

    {
      title: 'Judgement Pending',
      date: '20 May 2026',
      status: 'pending',
      description:
        'Final judiciary review pending.',
      icon: Scale,
    },
  ]

  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 15,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      className='
      relative

      overflow-hidden

      rounded-[26px]

      border
      border-white/[0.06]

      bg-[#081120]/95

      backdrop-blur-3xl

      p-5
      '
    >

      {/* GLOW */}
      <div className='absolute top-[-100px] right-[-80px] w-[220px] h-[220px] bg-yellow-500/10 blur-3xl rounded-full pointer-events-none' />

      {/* CONTENT */}
      <div className='relative z-10'>

        {/* HEADER */}
        <div className='flex items-start justify-between gap-4 mb-6'>

          {/* LEFT */}
          <div className='flex items-center gap-4'>

            {/* ICON */}
            <div
              className='
              w-14
              h-14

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

              <Clock3 size={24} />

            </div>

            {/* TEXT */}
            <div>

              <h2
                className='
                text-[24px]
                font-bold

                text-white

                flex
                items-center
                gap-2
                '
              >

                Timeline

                <Sparkles
                  size={15}
                  className='text-yellow-400'
                />

              </h2>

              <p className='text-slate-400 text-sm mt-1'>
                Judiciary progress tracking
              </p>

            </div>

          </div>

          {/* STATUS */}
          <div
            className='
            hidden
            lg:flex

            items-center
            gap-2

            px-3
            py-2

            rounded-full

            border
            border-green-500/20

            bg-green-500/10

            text-green-400

            text-xs
            font-semibold
            '
          >

            <ShieldCheck size={14} />

            Active

          </div>

        </div>

        {/* TIMELINE */}
        <div className='relative'>

          {/* LINE */}
          <div
            className='
            absolute

            left-[18px]
            top-2
            bottom-2

            w-[2px]

            bg-gradient-to-b
            from-yellow-500
            via-orange-400
            to-white/10
            '
          />

          {/* EVENTS */}
          <div className='space-y-5'>

            {events.map((event, index) => {

              const Icon = event.icon

              return (

                <motion.div
                  key={index}

                  whileHover={{
                    x: 2,
                  }}

                  className='
                  relative

                  flex
                  gap-4
                  '
                >

                  {/* ICON */}
                  <div
                    className={`
                    relative
                    z-10

                    w-9
                    h-9

                    rounded-xl

                    flex
                    items-center
                    justify-center

                    shrink-0

                    border

                    ${
                      event.status === 'completed'
                        ? `
                          bg-green-500/10
                          border-green-500/20
                          text-green-400
                        `
                        : event.status === 'active'
                        ? `
                          bg-yellow-500/10
                          border-yellow-500/20
                          text-yellow-400
                        `
                        : `
                          bg-white/[0.03]
                          border-white/[0.06]
                          text-slate-400
                        `
                    }
                    `}
                  >

                    <Icon size={16} />

                    {/* ACTIVE PULSE */}
                    {event.status === 'active' && (

                      <div
                        className='
                        absolute
                        inset-0

                        rounded-xl

                        border
                        border-yellow-400/30

                        animate-ping
                        '
                      />

                    )}

                  </div>

                  {/* CARD */}
                  <div
                    className='
                    relative

                    overflow-hidden

                    flex-1

                    rounded-[20px]

                    border
                    border-white/[0.06]

                    bg-white/[0.03]

                    p-4
                    '
                  >

                    {/* GLOW */}
                    <div className='absolute top-[-50px] right-[-40px] w-24 h-24 bg-yellow-500/10 blur-3xl rounded-full' />

                    <div className='relative z-10'>

                      {/* TOP */}
                      <div className='flex flex-col lg:flex-row lg:items-center justify-between gap-3'>

                        {/* LEFT */}
                        <div>

                          <h3 className='text-white font-semibold text-[16px]'>
                            {event.title}
                          </h3>

                          <p className='text-slate-400 text-sm leading-6 mt-2'>
                            {event.description}
                          </p>

                        </div>

                        {/* DATE */}
                        <div
                          className={`
                          flex
                          items-center
                          gap-2

                          px-3
                          py-2

                          rounded-full

                          border

                          text-xs
                          font-semibold

                          w-fit

                          ${
                            event.status === 'completed'
                              ? `
                                bg-green-500/10
                                border-green-500/20
                                text-green-400
                              `
                              : event.status === 'active'
                              ? `
                                bg-yellow-500/10
                                border-yellow-500/20
                                text-yellow-400
                              `
                              : `
                                bg-white/[0.03]
                                border-white/[0.06]
                                text-slate-400
                              `
                          }
                          `}
                        >

                          {event.status === 'completed'
                            ? <CheckCircle2 size={13} />
                            : <Clock3 size={13} />
                          }

                          {event.date}

                        </div>

                      </div>

                      {/* FOOTER */}
                      <div className='flex items-center justify-between mt-4 pt-4 border-t border-white/[0.06]'>

                        <span className='text-slate-500 text-xs'>
                          Judiciary workflow
                        </span>

                        <ChevronRight
                          size={15}
                          className='text-yellow-400'
                        />

                      </div>

                    </div>

                  </div>

                </motion.div>

              )

            })}

          </div>

        </div>

      </div>

    </motion.div>

  )

}