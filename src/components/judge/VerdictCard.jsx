import {
  Gavel,
  ShieldCheck,
  FileText,
  Sparkles,
  CheckCircle2,
  Scale,
  Download,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function VerdictCard() {

  const details = [
    {
      title: 'IPC',
      value: '420',
    },

    {
      title: 'Court',
      value: 'Delhi HC',
    },

    {
      title: 'Status',
      value: 'Closed',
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

              <Gavel size={20} />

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

                Final Verdict

                <Sparkles
                  size={14}
                  className='text-yellow-400'
                />

              </h2>

              <p className='text-slate-500 text-xs mt-1'>
                AI judiciary judgement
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
              Judgement Issued
            </h3>

            <p className='text-slate-500 text-xs mt-1'>
              Legal review completed
            </p>

          </div>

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

              <Scale size={18} />

            </div>

            {/* TEXT */}
            <div>

              <h3 className='text-white text-sm font-semibold'>
                Court Decision
              </h3>

              <p className='text-slate-500 text-xs mt-1'>
                Hon’ble AI Court
              </p>

            </div>

          </div>

          {/* CONTENT */}
          <div className='space-y-3 text-slate-300 text-sm leading-7'>

            <p>

              Documentary evidence and verified testimony establish the accused’s involvement under applicable IPC provisions.

            </p>

            <p>

              The prosecution successfully proved the sequence of events beyond reasonable doubt.

            </p>

            <p>

              The accused must comply with court orders and judicial remedies within the prescribed legal framework.

            </p>

          </div>

        </div>

        {/* DETAILS */}
        <div
          className='
          grid
          grid-cols-3

          gap-3

          mt-4
          '
        >

          {details.map((item, index) => (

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

              p-3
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

                <FileText size={15} />

              </div>

              {/* TEXT */}
              <p className='text-slate-500 text-[11px] mt-3'>
                {item.title}
              </p>

              <h3 className='text-white text-sm font-semibold mt-1'>
                {item.value}
              </h3>

            </motion.div>

          ))}

        </div>

        {/* FOOTER */}
        <div className='flex items-center gap-2 mt-4 text-green-400 text-[11px] font-semibold'>

          <CheckCircle2 size={12} />

          AI judgement generated successfully

        </div>

      </div>

    </motion.div>

  )

}