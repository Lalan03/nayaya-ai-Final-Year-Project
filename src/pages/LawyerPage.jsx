import DashboardLayout from '../layouts/DashboardLayout'

import GradientHeading from '../components/ui/GradientHeading'

import CaseFilters from '../components/lawyer/CaseFilters'
import CaseCard from '../components/lawyer/CaseCard'
import DraftGenerator from '../components/lawyer/DraftGenerator'
import EvidencePanel from '../components/lawyer/EvidencePanel'
import Timeline from '../components/lawyer/Timeline'

import {
  Briefcase,
  FileText,
  ShieldCheck,
  Clock3,
  Sparkles,
  Activity,
  ChevronRight,
  BrainCircuit,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function LawyerPage() {

  const stats = [
    {
      title: 'Active Cases',
      value: '42',
      icon: Briefcase,
      color: 'from-yellow-500 to-orange-400',
    },

    {
      title: 'Hearings',
      value: '18',
      icon: Clock3,
      color: 'from-orange-500 to-red-400',
    },

    {
      title: 'AI Drafts',
      value: '91',
      icon: FileText,
      color: 'from-blue-500 to-cyan-400',
    },

    {
      title: 'Verified',
      value: '73',
      icon: ShieldCheck,
      color: 'from-green-500 to-emerald-400',
    },
  ]

  return (

    <DashboardLayout>

      {/* HERO */}
      <div
        className='
        relative

        overflow-hidden

        rounded-[28px]

        border
        border-white/[0.06]

        bg-[#081120]/95

        backdrop-blur-3xl

        p-5
        lg:p-6
        '
      >

        {/* GLOW */}
        <div className='absolute top-[-120px] left-[-100px] w-[260px] h-[260px] bg-yellow-500/10 blur-3xl rounded-full pointer-events-none' />

        <div className='absolute bottom-[-120px] right-[-100px] w-[260px] h-[260px] bg-orange-500/10 blur-3xl rounded-full pointer-events-none' />

        {/* GRID */}
        <div className='absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:32px_32px]' />

        <div
          className='
          relative
          z-10

          flex
          flex-col
          xl:flex-row

          items-start
          xl:items-center

          justify-between

          gap-6
          '
        >

          {/* LEFT */}
          <div className='max-w-3xl'>

            <GradientHeading
              title='Lawyer Workspace'
              subtitle='Smart AI legal platform for case tracking, judiciary workflows, evidence analysis, and intelligent legal drafting.'
              badge='AI Legal Workspace'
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

            rounded-[26px]

            border
            border-yellow-500/20

            bg-yellow-500/10

            p-5

            w-full
            xl:w-[300px]
            '
          >

            <div className='absolute top-[-50px] right-[-50px] w-24 h-24 bg-yellow-500/10 blur-3xl rounded-full' />

            <div className='relative z-10'>

              {/* TOP */}
              <div className='flex items-center justify-between'>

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

                  <BrainCircuit size={26} />

                </div>

                <div className='flex items-center gap-2 text-green-400 text-xs font-semibold'>

                  <div className='w-2 h-2 rounded-full bg-green-400 animate-pulse' />

                  LIVE

                </div>

              </div>

              {/* TEXT */}
              <h3 className='text-[24px] font-bold text-white mt-5'>
                Legal AI
              </h3>

              <p className='text-yellow-400 text-sm mt-1'>
                Judiciary intelligence engine
              </p>

              {/* PROGRESS */}
              <div className='mt-5'>

                <div className='flex items-center justify-between text-xs mb-2'>

                  <span className='text-slate-400'>
                    Draft Accuracy
                  </span>

                  <span className='text-white font-bold'>
                    96%
                  </span>

                </div>

                <div className='w-full h-2 rounded-full bg-black/30 overflow-hidden'>

                  <div className='h-full w-[96%] rounded-full bg-gradient-to-r from-yellow-400 to-orange-400' />

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

      {/* STATS */}
      <div
        className='
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4

        gap-5

        mt-8
        '
      >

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
                y: -4,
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

              shadow-[0_10px_40px_rgba(0,0,0,0.35)]
              '
            >

              <div className='absolute top-[-60px] right-[-40px] w-28 h-28 bg-yellow-500/10 blur-3xl rounded-full' />

              <div className='relative z-10'>

                {/* TOP */}
                <div className='flex items-start justify-between'>

                  <div>

                    <p className='text-slate-400 text-sm'>
                      {item.title}
                    </p>

                    <h2 className='text-[38px] font-black text-white mt-4'>
                      {item.value}
                    </h2>

                  </div>

                  <div
                    className={`
                    w-14
                    h-14

                    rounded-2xl

                    bg-gradient-to-r
                    ${item.color}

                    flex
                    items-center
                    justify-center

                    text-black
                    `}
                  >

                    <Icon size={24} />

                  </div>

                </div>

                {/* FOOTER */}
                <div className='mt-5 flex items-center justify-between'>

                  <div className='flex items-center gap-2 text-green-400 text-xs font-semibold'>

                    <Activity size={14} />

                    +12%

                  </div>

                  <div className='text-slate-500 text-xs'>
                    Analytics
                  </div>

                </div>

              </div>

            </motion.div>

          )

        })}

      </div>

      {/* FILTERS */}
      <div className='mt-8'>

        <div
          className='
          relative

          overflow-hidden

          rounded-[26px]

          border
          border-white/[0.06]

          bg-[#081120]/95

          backdrop-blur-3xl

          p-2
          '
        >

          <CaseFilters />

        </div>

      </div>

      {/* MAIN */}
      <div
        className='
        grid
        grid-cols-1
        2xl:grid-cols-12

        gap-5

        mt-8
        '
      >

        {/* LEFT */}
        <div className='2xl:col-span-8 space-y-5'>

          {/* HEADER */}
          <div className='flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4'>

            <div>

              <div className='flex items-center gap-3'>

                <Sparkles
                  size={16}
                  className='text-yellow-400'
                />

                <h2 className='text-[28px] font-bold text-white'>
                  Active Cases
                </h2>

              </div>

              <p className='text-slate-500 text-sm mt-2'>
                AI monitored legal workflows
              </p>

            </div>

            <button
              className='
              flex
              items-center
              gap-2

              px-4
              py-3

              rounded-2xl

              border
              border-white/[0.06]

              bg-white/[0.03]

              text-sm
              font-medium

              hover:border-yellow-500/20

              transition-all
              '
            >

              View All

              <ChevronRight size={15} />

            </button>

          </div>

          {/* CASES */}
          <div className='space-y-5'>

            <CaseCard
              title='Contract Dispute'
              caseNo='DEL-2026-100'
              court='Delhi High Court'
              status='Open'
              hearingDate='20 May 2026'
            />

            <CaseCard
              title='Cyber Crime Investigation'
              caseNo='MUM-2026-451'
              court='Mumbai Sessions Court'
              status='Pending'
              hearingDate='25 May 2026'
            />

          </div>

          {/* EVIDENCE */}
          <div
            className='
            relative

            overflow-hidden

            rounded-[26px]

            border
            border-white/[0.06]

            bg-[#081120]/95

            backdrop-blur-3xl

            p-2
            '
          >

            <EvidencePanel />

          </div>

        </div>

        {/* RIGHT */}
        <div className='2xl:col-span-4 space-y-5'>

          {/* DRAFT */}
          <div
            className='
            relative

            overflow-hidden

            rounded-[26px]

            border
            border-white/[0.06]

            bg-[#081120]/95

            backdrop-blur-3xl

            p-2
            '
          >

            <DraftGenerator />

          </div>

          {/* TIMELINE */}
          <div
            className='
            relative

            overflow-hidden

            rounded-[26px]

            border
            border-white/[0.06]

            bg-[#081120]/95

            backdrop-blur-3xl

            p-2
            '
          >

            <Timeline />

          </div>

        </div>

      </div>

    </DashboardLayout>

  )

}