import DashboardLayout from '../layouts/DashboardLayout'

import GradientHeading from '../components/ui/GradientHeading'

import JudgementPanel from '../components/judge/JudgementPanel'
import EvidenceWeight from '../components/judge/EvidenceWeight'
import RebuttalPanel from '../components/judge/RebuttalPanel'

import {
  Scale,
  Gavel,
  BrainCircuit,
  ShieldCheck,
  Activity,
  FileCheck2,
  Sparkles,
  ChevronRight,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function JudgePage() {

  const stats = [
    {
      title: 'AI Verdict Accuracy',
      value: '97%',
      icon: BrainCircuit,
      color: 'from-yellow-500 to-orange-400',
    },
    {
      title: 'Cases Reviewed',
      value: '241',
      icon: FileCheck2,
      color: 'from-blue-500 to-cyan-400',
    },
    {
      title: 'Evidence Verified',
      value: '89',
      icon: ShieldCheck,
      color: 'from-green-500 to-emerald-400',
    },
    {
      title: 'Pending Decisions',
      value: '14',
      icon: Gavel,
      color: 'from-orange-500 to-red-400',
    },
  ]

  return (

    <DashboardLayout>

      {/* HERO */}
      <div className='relative overflow-hidden rounded-[40px]'>

        {/* GLOWS */}
        <div className='absolute top-[-120px] left-[-100px] w-[320px] h-[320px] bg-yellow-500/10 blur-3xl rounded-full pointer-events-none' />

        <div className='absolute bottom-[-120px] right-[-100px] w-[320px] h-[320px] bg-orange-500/10 blur-3xl rounded-full pointer-events-none' />

        {/* GRID */}
        <div className='absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:45px_45px]' />

        <div
          className='
          relative
          overflow-hidden

          rounded-[40px]

          border
          border-white/10

          bg-[#0B1120]/70

          backdrop-blur-3xl

          p-8
          md:p-10
          '
        >

          <div className='flex flex-col xl:flex-row items-start xl:items-center justify-between gap-8'>

            {/* LEFT */}
            <div className='max-w-4xl'>

              <GradientHeading
                title='AI Judge Bench'
                subtitle='Advanced judiciary intelligence engine for AI powered legal analysis, evidence validation, verdict generation, rebuttal detection, and intelligent court decision workflows.'
                badge='AI Judicial Core Active'
              />

            </div>

            {/* AI STATUS */}
            <motion.div
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              className='
              relative
              overflow-hidden

              rounded-[32px]

              border
              border-yellow-500/20

              bg-yellow-500/10

              p-6

              min-w-[320px]
              '
            >

              <div className='absolute top-[-50px] right-[-50px] w-28 h-28 bg-yellow-500/10 blur-3xl rounded-full' />

              <div className='relative z-10'>

                {/* TOP */}
                <div className='flex items-center justify-between'>

                  <div
                    className='
                    w-16
                    h-16

                    rounded-[24px]

                    bg-gradient-to-r
                    from-yellow-500
                    to-orange-400

                    flex
                    items-center
                    justify-center

                    text-black

                    shadow-[0_0_35px_rgba(251,191,36,0.35)]
                    '
                  >

                    <Scale size={32} />

                  </div>

                  <div className='flex items-center gap-2 text-yellow-400 text-sm font-semibold'>

                    <div className='w-3 h-3 rounded-full bg-yellow-400 animate-pulse' />

                    ACTIVE

                  </div>

                </div>

                {/* TEXT */}
                <h3 className='text-3xl font-black text-white mt-6'>
                  Judiciary AI
                </h3>

                <p className='text-yellow-400 mt-2'>
                  Real-time legal intelligence engine
                </p>

                {/* PROGRESS */}
                <div className='mt-6'>

                  <div className='flex items-center justify-between text-sm mb-3'>

                    <span className='text-slate-400'>
                      Judicial Confidence
                    </span>

                    <span className='text-white font-bold'>
                      97%
                    </span>

                  </div>

                  <div className='w-full h-3 rounded-full bg-black/30 overflow-hidden'>

                    <div className='h-full w-[97%] rounded-full bg-gradient-to-r from-yellow-400 to-orange-400' />

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-10'>

        {stats.map((item, index) => {

          const Icon = item.icon

          return (

            <motion.div
              key={index}
              initial={{
                opacity: 0,
                y: 20,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: index * 0.1,
              }}
              whileHover={{
                y: -5,
              }}
              className='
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

              <div className='absolute top-[-60px] right-[-40px] w-32 h-32 bg-yellow-500/10 blur-3xl rounded-full' />

              <div className='relative z-10'>

                {/* TOP */}
                <div className='flex items-start justify-between'>

                  <div>

                    <p className='text-slate-400 text-sm'>
                      {item.title}
                    </p>

                    <h2 className='text-5xl font-black text-white mt-5'>
                      {item.value}
                    </h2>

                  </div>

                  <div
                    className={`
                      w-16
                      h-16

                      rounded-[24px]

                      bg-gradient-to-r
                      ${item.color}

                      flex
                      items-center
                      justify-center

                      text-black
                    `}
                  >

                    <Icon size={30} />

                  </div>

                </div>

                {/* FOOTER */}
                <div className='mt-7 flex items-center justify-between'>

                  <div className='flex items-center gap-2 text-green-400 text-sm font-semibold'>

                    <Activity size={16} />

                    +8%

                  </div>

                  <div className='text-slate-500 text-sm'>
                    Judiciary Analytics
                  </div>

                </div>

              </div>

            </motion.div>

          )
        })}

      </div>

      {/* MAIN SECTION */}
      <div className='grid grid-cols-1 2xl:grid-cols-12 gap-6 mt-10'>

        {/* EVIDENCE */}
        <motion.div
          initial={{
            opacity: 0,
            x: -20,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className='2xl:col-span-4'
        >

          <div
            className='
            relative
            overflow-hidden

            rounded-[36px]

            border
            border-white/10

            bg-[#0B1120]/80

            backdrop-blur-3xl

            shadow-[0_15px_60px_rgba(0,0,0,0.35)]

            h-full

            p-2
            '
          >

            <div className='absolute top-[-100px] left-[-80px] w-[250px] h-[250px] bg-yellow-500/10 blur-3xl rounded-full' />

            <div className='relative z-10'>

              <EvidenceWeight />

            </div>

          </div>

        </motion.div>

        {/* JUDGEMENT */}
        <motion.div
          initial={{
            opacity: 0,
            x: 20,
          }}
          animate={{
            opacity: 1,
            x: 0,
          }}
          className='2xl:col-span-8'
        >

          <div
            className='
            relative
            overflow-hidden

            rounded-[36px]

            border
            border-white/10

            bg-[#0B1120]/80

            backdrop-blur-3xl

            shadow-[0_15px_60px_rgba(0,0,0,0.35)]

            h-full

            p-2
            '
          >

            <div className='absolute top-[-120px] right-[-80px] w-[280px] h-[280px] bg-orange-500/10 blur-3xl rounded-full' />

            <div className='relative z-10'>

              <JudgementPanel />

            </div>

          </div>

        </motion.div>

      </div>

      {/* REBUTTAL */}
      <motion.div
        initial={{
          opacity: 0,
          y: 20,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        className='mt-10'
      >

        {/* HEADER */}
        <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-5 mb-8'>

          <div>

            <div className='flex items-center gap-3'>

              <Sparkles
                size={18}
                className='text-yellow-400'
              />

              <h2 className='text-3xl font-black text-white'>
                Rebuttal Intelligence
              </h2>

            </div>

            <p className='text-slate-500 mt-3'>
              AI detected inconsistencies, contradictions, and legal rebuttal insights.
            </p>

          </div>

          <button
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
            font-semibold

            hover:border-yellow-500/20

            transition-all
            '
          >

            Export Analysis

            <ChevronRight size={16} />

          </button>

        </div>

        {/* PANEL */}
        <div
          className='
          relative
          overflow-hidden

          rounded-[36px]

          border
          border-white/10

          bg-[#0B1120]/80

          backdrop-blur-3xl

          shadow-[0_15px_60px_rgba(0,0,0,0.35)]

          p-2
          '
        >

          <div className='absolute bottom-[-120px] left-[-100px] w-[280px] h-[280px] bg-yellow-500/10 blur-3xl rounded-full' />

          <div className='relative z-10'>

            <RebuttalPanel />

          </div>

        </div>

      </motion.div>

    </DashboardLayout>
  )
}