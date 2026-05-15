import {
  FileText,
  ShieldCheck,
  Scale,
  CheckCircle2,
  Clock3,
  Sparkles,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function FIRTimeline() {

  const timeline = [
    {
      title: 'FIR Submitted',
      description:
        'Complaint filed successfully.',
      time: '10:30 AM',
      status: 'completed',
      icon: FileText,
    },

    {
      title: 'Police Verification',
      description:
        'Evidence verification in progress.',
      time: '12:15 PM',
      status: 'active',
      icon: ShieldCheck,
    },

    {
      title: 'Court Review',
      description:
        'Judicial review pending.',
      time: 'Pending',
      status: 'pending',
      icon: Scale,
    },
  ]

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

      rounded-[24px]

      border
      border-white/[0.06]

      bg-[#081120]/95

      backdrop-blur-2xl

      p-5
      '
    >

      {/* GLOW */}
      <div className='absolute top-[-80px] right-[-60px] w-[180px] h-[180px] bg-yellow-500/10 blur-3xl rounded-full pointer-events-none' />

      <div className='relative z-10'>

        {/* HEADER */}
        <div className='flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 mb-6'>

          {/* LEFT */}
          <div className='flex items-center gap-4'>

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
              '
            >

              <Clock3 size={20} />

            </div>

            {/* TEXT */}
            <div>

              <h2
                className='
                text-[22px]
                font-bold

                text-white

                flex
                items-center
                gap-2
                '
              >

                FIR Timeline

                <Sparkles
                  size={14}
                  className='text-yellow-400'
                />

              </h2>

              <p className='text-slate-500 text-xs mt-1'>
                FIR verification tracking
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

            px-4
            py-2

            rounded-xl

            border
            border-green-500/20

            bg-green-500/10

            text-green-400

            text-xs
            font-semibold
            '
          >

            <CheckCircle2 size={13} />

            Live Tracking

          </div>

        </div>

        {/* TIMELINE */}
        <div className='relative'>

          {/* LINE */}
          <div
            className='
            absolute

            left-[20px]
            top-2
            bottom-2

            w-[2px]

            rounded-full

            bg-gradient-to-b
            from-yellow-500
            via-orange-400
            to-white/10
            '
          />

          {/* ITEMS */}
          <div className='space-y-4'>

            {timeline.map((item, index) => {

              const Icon = item.icon

              return (

                <motion.div
                  key={index}

                  whileHover={{
                    x: 2,
                  }}

                  className='relative flex gap-4'
                >

                  {/* ICON */}
                  <div
                    className={`
                    relative
                    z-10

                    w-10
                    h-10

                    rounded-xl

                    flex
                    items-center
                    justify-center

                    border

                    shrink-0

                    ${
                      item.status === 'completed'
                        ? `
                          bg-green-500/10
                          border-green-500/20
                          text-green-400
                        `
                        : item.status === 'active'
                        ? `
                          bg-yellow-500/10
                          border-yellow-500/20
                          text-yellow-400
                        `
                        : `
                          bg-white/[0.03]
                          border-white/[0.06]
                          text-slate-500
                        `
                    }
                    `}
                  >

                    <Icon size={15} />

                    {/* ACTIVE PULSE */}
                    {item.status === 'active' && (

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

                  {/* CONTENT */}
                  <div
                    className='
                    flex-1

                    rounded-[18px]

                    border
                    border-white/[0.06]

                    bg-white/[0.03]

                    p-4
                    '
                  >

                    {/* TOP */}
                    <div className='flex flex-col md:flex-row md:items-center justify-between gap-3'>

                      {/* TEXT */}
                      <div>

                        <h3 className='text-white text-sm font-semibold'>
                          {item.title}
                        </h3>

                        <p className='text-slate-500 text-xs leading-6 mt-1'>
                          {item.description}
                        </p>

                      </div>

                      {/* TIME */}
                      <div
                        className={`
                        px-3
                        py-1.5

                        rounded-full

                        text-[11px]
                        font-semibold

                        w-fit

                        ${
                          item.status === 'completed'
                            ? `
                              bg-green-500/10
                              text-green-400
                            `
                            : item.status === 'active'
                            ? `
                              bg-yellow-500/10
                              text-yellow-400
                            `
                            : `
                              bg-white/[0.03]
                              text-slate-400
                            `
                        }
                        `}
                      >

                        {item.time}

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