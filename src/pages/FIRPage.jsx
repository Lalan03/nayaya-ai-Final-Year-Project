import DashboardLayout from '../layouts/DashboardLayout'

import GradientHeading from '../components/ui/GradientHeading'

import FIRForm from '../components/fir/FIRForm'
import FIRDashboard from '../components/fir/FIRDashboard'
import FIRTimeline from '../components/fir/FIRTimeline'

import {
  ShieldCheck,
  FileText,
  Clock3,
  Activity,
  Sparkles,
  Siren,
  ChevronRight,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function FIRPage() {

  const stats = [
    {
      title: 'Registered FIRs',
      value: '126',
      icon: FileText,
      color: 'from-yellow-500 to-orange-400',
    },
    {
      title: 'Pending Review',
      value: '18',
      icon: Clock3,
      color: 'from-orange-500 to-amber-400',
    },
    {
      title: 'Verified Cases',
      value: '91',
      icon: ShieldCheck,
      color: 'from-green-500 to-emerald-400',
    },
    {
      title: 'Live Incidents',
      value: '07',
      icon: Siren,
      color: 'from-red-500 to-rose-400',
    },
  ]

  return (

    <DashboardLayout>

      {/* HERO */}
      <div className='relative overflow-hidden rounded-[40px]'>

        {/* GLOW */}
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
                title='Digital FIR Dashboard'
                subtitle='AI powered FIR registration, evidence tracking, police verification, judiciary workflow monitoring, and secure digital complaint management platform.'
                badge='National Judiciary FIR System'
              />

            </div>

            {/* RIGHT STATUS */}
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
              border-green-500/20

              bg-green-500/10

              p-6

              min-w-[320px]
              '
            >

              <div className='absolute top-[-50px] right-[-50px] w-28 h-28 bg-green-500/10 blur-3xl rounded-full' />

              <div className='relative z-10'>

                {/* TOP */}
                <div className='flex items-center justify-between'>

                  <div
                    className='
                    w-16
                    h-16

                    rounded-[24px]

                    bg-green-500/20

                    flex
                    items-center
                    justify-center

                    text-green-400
                    '
                  >

                    <ShieldCheck size={32} />

                  </div>

                  <div className='flex items-center gap-2 text-green-400 text-sm font-semibold'>

                    <div className='w-3 h-3 rounded-full bg-green-400 animate-pulse' />

                    LIVE

                  </div>

                </div>

                {/* TEXT */}
                <h3 className='text-3xl font-black text-white mt-6'>
                  FIR Monitoring
                </h3>

                <p className='text-green-400 mt-2'>
                  Judiciary systems operational
                </p>

                {/* PROGRESS */}
                <div className='mt-6'>

                  <div className='flex items-center justify-between text-sm mb-3'>

                    <span className='text-slate-400'>
                      System Security
                    </span>

                    <span className='text-white font-bold'>
                      98%
                    </span>

                  </div>

                  <div className='w-full h-3 rounded-full bg-black/30 overflow-hidden'>

                    <div className='h-full w-[98%] rounded-full bg-gradient-to-r from-green-400 to-emerald-500' />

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

              {/* GLOW */}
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

                      shadow-[0_0_35px_rgba(251,191,36,0.3)]
                    `}
                  >

                    <Icon size={30} />

                  </div>

                </div>

                {/* FOOTER */}
                <div className='mt-7 flex items-center justify-between'>

                  <div className='flex items-center gap-2 text-green-400 text-sm font-semibold'>

                    <Activity size={16} />

                    +12%

                  </div>

                  <div className='text-slate-500 text-sm'>
                    This Month
                  </div>

                </div>

              </div>

            </motion.div>

          )
        })}

      </div>

      {/* MAIN SECTION */}
      <div className='grid grid-cols-1 2xl:grid-cols-12 gap-6 mt-10'>

        {/* FIR FORM */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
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

            p-2
            '
          >

            <div className='absolute top-[-100px] right-[-70px] w-[250px] h-[250px] bg-yellow-500/10 blur-3xl rounded-full' />

            <div className='relative z-10'>

              <FIRForm />

            </div>

          </div>

        </motion.div>

        {/* TIMELINE */}
        <motion.div
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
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

            <div className='absolute top-[-100px] right-[-70px] w-[250px] h-[250px] bg-orange-500/10 blur-3xl rounded-full' />

            <div className='relative z-10'>

              <FIRTimeline />

            </div>

          </div>

        </motion.div>

      </div>

      {/* FIR DASHBOARD */}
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
                FIR Monitoring Dashboard
              </h2>

            </div>

            <p className='text-slate-500 mt-3'>
              AI tracked digital FIR complaint records and investigation workflow.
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

            View All FIRs

            <ChevronRight size={16} />

          </button>

        </div>

        {/* DASHBOARD */}
        <FIRDashboard />

      </motion.div>

    </DashboardLayout>
  )
}