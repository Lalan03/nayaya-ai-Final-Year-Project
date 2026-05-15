import { useState } from 'react'

import {
  FileText,
  Wand2,
  Download,
  Sparkles,
  Scale,
  ShieldCheck,
  ChevronDown,
  PenTool,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function DraftGenerator() {

  const [draftType, setDraftType] =
    useState('Legal Notice')

  const [caseDetails, setCaseDetails] =
    useState('')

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
        <div className='flex items-start justify-between gap-4'>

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

              <FileText size={24} />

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

                Draft Generator

                <Sparkles
                  size={16}
                  className='text-yellow-400'
                />

              </h2>

              <p className='text-slate-400 text-sm mt-1'>
                AI legal drafting assistant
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

        {/* FORM */}
        <div className='mt-6 space-y-5'>

          {/* SELECT */}
          <div>

            <label className='flex items-center gap-2 text-slate-300 text-sm mb-3'>

              <Scale
                size={14}
                className='text-yellow-400'
              />

              Draft Type

            </label>

            <div className='relative'>

              <select
                value={draftType}
                onChange={(e) =>
                  setDraftType(
                    e.target.value
                  )
                }
                className='
                w-full
                h-12

                rounded-2xl

                border
                border-white/[0.06]

                bg-white/[0.03]

                px-4

                text-sm
                text-white

                outline-none

                appearance-none

                focus:border-yellow-500/20
                '
              >

                <option className='bg-[#081120]'>
                  Legal Notice
                </option>

                <option className='bg-[#081120]'>
                  Affidavit
                </option>

                <option className='bg-[#081120]'>
                  Petition
                </option>

                <option className='bg-[#081120]'>
                  Bail Application
                </option>

                <option className='bg-[#081120]'>
                  Agreement
                </option>

              </select>

              <ChevronDown
                size={16}
                className='absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none'
              />

            </div>

          </div>

          {/* TEXTAREA */}
          <div>

            <label className='flex items-center gap-2 text-slate-300 text-sm mb-3'>

              <PenTool
                size={14}
                className='text-orange-400'
              />

              Case Details

            </label>

            <textarea
              value={caseDetails}

              onChange={(e) =>
                setCaseDetails(
                  e.target.value
                )
              }

              placeholder='Describe legal case details...'

              className='
              w-full

              min-h-[160px]

              rounded-[22px]

              border
              border-white/[0.06]

              bg-white/[0.03]

              p-4

              text-sm
              text-white

              placeholder:text-slate-500

              outline-none

              resize-none

              leading-7

              focus:border-yellow-500/20
              '
            />

          </div>


            <div className='flex items-start gap-3'>


              <div>

            </div>

          </div>

          {/* BUTTONS */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4 pt-1'>

            {/* GENERATE */}
            <motion.button

              whileHover={{
                scale: 1.01,
              }}

              whileTap={{
                scale: 0.96,
              }}

              className='
              h-12

              rounded-2xl

              bg-gradient-to-r
              from-yellow-500
              to-orange-400

              text-black
              font-semibold
              text-sm

              flex
              items-center
              justify-center
              gap-2
              '
            >

              <Wand2 size={16} />

              Generate Draft

            </motion.button>

            {/* DOWNLOAD */}
            <motion.button

              whileHover={{
                scale: 1.01,
              }}

              whileTap={{
                scale: 0.96,
              }}

              className='
              h-12

              rounded-2xl

              border
              border-white/[0.06]

              bg-white/[0.03]

              text-white
              text-sm
              font-medium

              flex
              items-center
              justify-center
              gap-2

              hover:border-yellow-500/20

              transition-all
              '
            >

              <Download size={16} />

              Download

            </motion.button>

          </div>

        </div>

      </div>

    </motion.div>

  )

}