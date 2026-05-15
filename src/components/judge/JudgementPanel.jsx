import {
  Scale,
  FileText,
  Gavel,
  Download,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  CalendarDays,
  Building2,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function JudgementPanel() {

  const legalSections = [
    'IPC 420',
    'Contract Act',
    'CPC',
    'Evidence Act',
  ]

  const info = [
    {
      title: 'Case',
      value: 'DEL-451',
      icon: FileText,
    },

    {
      title: 'Court',
      value: 'Delhi HC',
      icon: Building2,
    },

    {
      title: 'Date',
      value: '15 May 2026',
      icon: CalendarDays,
    },

    {
      title: 'Status',
      value: 'Issued',
      icon: CheckCircle2,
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

      p-4
      '
    >

      {/* GLOW */}
      <div className='absolute top-[-80px] right-[-60px] w-[180px] h-[180px] bg-yellow-500/10 blur-3xl rounded-full pointer-events-none' />

      <div className='relative z-10'>

        {/* HEADER */}
        <div className='flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4'>

          {/* LEFT */}
          <div className='flex items-center gap-3'>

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

              <Scale size={20} />

            </div>

            {/* TEXT */}
            <div>

              <h2
                className='
                text-[20px]
                font-bold

                text-white

                flex
                items-center
                gap-2
                '
              >

                AI Judgement

                <Sparkles
                  size={14}
                  className='text-yellow-400'
                />

              </h2>

              <p className='text-slate-500 text-xs mt-1'>
                Judiciary decision analysis
              </p>

            </div>

          </div>

          {/* BUTTON */}
          <motion.button

            whileHover={{
              scale: 1.01,
            }}

            whileTap={{
              scale: 0.96,
            }}

            className='
            h-11

            px-4

            rounded-2xl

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

            <Download size={15} />

            Download

          </motion.button>

        </div>

        {/* STATUS */}
        <div
          className='
          mt-4

          flex
          items-center
          gap-3

          rounded-[18px]

          border
          border-green-500/20

          bg-green-500/10

          p-3.5
          '
        >

          {/* ICON */}
          <div
            className='
            w-10
            h-10

            rounded-xl

            bg-green-500/20

            flex
            items-center
            justify-center

            text-green-400
            '
          >

            <ShieldCheck size={16} />

          </div>

          {/* TEXT */}
          <div>

            <h3 className='text-green-400 text-sm font-semibold'>
              Verdict Generated
            </h3>

            <p className='text-slate-500 text-xs mt-1'>
              AI legal validation completed
            </p>

          </div>

        </div>

        {/* INFO */}
        <div
          className='
          grid
          grid-cols-2
          lg:grid-cols-4

          gap-3

          mt-4
          '
        >

          {info.map((item, index) => {

            const Icon = item.icon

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

                {/* ICON */}
                <div
                  className='
                  w-10
                  h-10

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

                  <Icon size={16} />

                </div>

                {/* TEXT */}
                <p className='text-slate-500 text-xs mt-3'>
                  {item.title}
                </p>

                <h3
                  className={`
                  text-sm
                  font-semibold

                  mt-1

                  ${
                    item.title === 'Status'
                      ? 'text-green-400'
                      : 'text-white'
                  }
                  `}
                >

                  {item.value}

                </h3>

              </motion.div>

            )

          })}

        </div>

        {/* VERDICT */}
        <div
          className='
          mt-4

          rounded-[20px]

          border
          border-white/[0.06]

          bg-white/[0.03]

          p-4
          '
        >

          {/* TOP */}
          <div className='flex items-center gap-3 mb-4'>

            {/* ICON */}
            <div
              className='
              w-11
              h-11

              rounded-xl

              bg-gradient-to-r
              from-yellow-500
              to-orange-400

              flex
              items-center
              justify-center

              text-black
              '
            >

              <Gavel size={18} />

            </div>

            {/* TEXT */}
            <div>

              <h3 className='text-white text-sm font-semibold'>
                Final Decision
              </h3>

              <p className='text-slate-500 text-xs mt-1'>
                AI judiciary recommendation
              </p>

            </div>

          </div>

          {/* CONTENT */}
          <div className='space-y-3 text-slate-300 text-sm leading-7'>

            <p>

              Documentary evidence confirms breach of contractual obligations and negligence by the respondent.

            </p>

            <p>

              The petitioner is eligible for compensation and legal remedies under applicable Indian law.

            </p>

            <p>

              Non-compliance may lead to additional legal enforcement proceedings.

            </p>

          </div>

        </div>

        {/* LEGAL SECTIONS */}
        <div className='mt-4'>

          <div className='flex items-center gap-2 mb-3'>

            <FileText
              size={15}
              className='text-yellow-400'
            />

            <h3 className='text-white text-sm font-semibold'>
              Legal Sections
            </h3>

          </div>

          {/* TAGS */}
          <div className='flex flex-wrap gap-2'>

            {legalSections.map((section, index) => (

              <motion.div
                key={index}

                whileHover={{
                  y: -1,
                }}

                className='
                px-3
                py-2

                rounded-xl

                border
                border-white/[0.06]

                bg-white/[0.03]

                text-slate-300

                text-xs
                font-medium

                hover:border-yellow-500/20

                transition-all
                '
              >

                {section}

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </motion.div>

  )

}