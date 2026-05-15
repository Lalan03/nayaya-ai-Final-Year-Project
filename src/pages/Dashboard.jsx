import DashboardLayout from '../layouts/DashboardLayout'

import {
  Briefcase,
  FileText,
  Gavel,
  TrendingUp,
  Bell,
  Activity,
  Sparkles,
  BrainCircuit,
  ShieldCheck,
  ChevronRight,
  Clock3,
  ArrowUpRight,
  ScanSearch,
  BarChart3,
  CheckCircle2,
} from 'lucide-react'

import {
  motion,
} from 'framer-motion'

import GradientHeading from '../components/ui/GradientHeading'

import CaseTrendChart from '../components/charts/CaseTrendChart'
import FIRStatsChart from '../components/charts/FIRStatsChart'
import EvidenceChart from '../components/charts/EvidenceChart'

export default function Dashboard() {

  /* =========================
     STATS
  ========================== */

  const stats = [
    {
      title: 'Active Cases',
      value: '42',
      growth: '+12%',
      icon: Briefcase,
      color:
        'from-yellow-500 to-orange-400',
    },

    {
      title: 'Pending Hearings',
      value: '18',
      growth: '+8%',
      icon: Clock3,
      color:
        'from-cyan-500 to-blue-500',
    },

    {
      title: 'FIR Registered',
      value: '126',
      growth: '+15%',
      icon: FileText,
      color:
        'from-green-500 to-emerald-400',
    },

    {
      title: 'AI Verdicts',
      value: '91',
      growth: '+11%',
      icon: Gavel,
      color:
        'from-pink-500 to-purple-500',
    },
  ]

  /* =========================
     RECENT CASES
  ========================== */

  const recentCases = [
    {
      title: 'Cyber Fraud Investigation',
      court: 'Delhi High Court',
      id: 'DEL-2201',
      status: 'Active',
      color: 'text-green-400',
    },

    {
      title: 'Property Ownership Case',
      court: 'Mumbai Civil Court',
      id: 'MUM-1029',
      status: 'Pending',
      color: 'text-yellow-400',
    },

    {
      title: 'Corporate Contract Violation',
      court: 'Lucknow Sessions Court',
      id: 'LKO-4502',
      status: 'Review',
      color: 'text-cyan-400',
    },
  ]

  /* =========================
     UPDATES
  ========================== */

  const updates = [
    {
      title: 'AI Judgement Generated',
      desc:
        'Judicial recommendation successfully generated for hearing review.',
      icon: BrainCircuit,
      color:
        'bg-blue-500/10 text-blue-400',
    },

    {
      title: 'FIR Approved',
      desc:
        'Cyber crime FIR approved by magistrate.',
      icon: ShieldCheck,
      color:
        'bg-green-500/10 text-green-400',
    },

    {
      title: 'Hearing Scheduled',
      desc:
        'Court hearing fixed at 2:00 PM before Delhi High Court.',
      icon: Activity,
      color:
        'bg-yellow-500/10 text-yellow-400',
    },
  ]

  /* =========================
     QUICK ACTIONS
  ========================== */

  const quickActions = [
    {
      title: 'Generate AI Draft',
      icon: Sparkles,
      color:
        'from-yellow-500 to-orange-400',
    },

    {
      title: 'Upload Evidence',
      icon: ScanSearch,
      color:
        'from-blue-500 to-cyan-400',
    },

    {
      title: 'Court Analytics',
      icon: BarChart3,
      color:
        'from-green-500 to-emerald-400',
    },
  ]

  return (

    <DashboardLayout>

      {/* =========================
          HERO SECTION
      ========================== */}

      <div
        className='
        relative

        overflow-hidden

        rounded-[30px]

        border
        border-white/10

        bg-[#081120]/90

        backdrop-blur-3xl

        p-1
        md:p-2
        '
      >

        {/* GLOW */}
        <div
          className='
          absolute
          top-[-140px]
          left-[-120px]

          w-[340px]
          h-[340px]

          bg-yellow-500/10

          rounded-full

          blur-3xl
          '
        />

        <div
          className='
          absolute
          bottom-[-140px]
          right-[-120px]

          w-[340px]
          h-[340px]

          bg-orange-500/10

          rounded-full

          blur-3xl
          '
        />

        {/* GRID */}
        <div className='absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:45px_45px]' />

        {/* CONTENT */}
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

          gap-5
          '
        >

          {/* LEFT */}
          <div className='max-w-4xl'>

            <GradientHeading
              title='Judicial Intelligence Dashboard'
              subtitle='AI powered Indian judiciary ecosystem with legal analytics, FIR tracking, smart court automation, evidence monitoring, and real-time judicial intelligence.'
            />

            {/* BADGES */}
            <div className='flex flex-wrap gap-4 mt-8'>

              <div
                className='
                flex
                items-center
                gap-2

                px-5
                py-3

                rounded-2xl

                bg-yellow-500/10

                border
                border-yellow-500/20

                text-yellow-400

                font-medium
                '
              >

                <Sparkles size={18} />

                AI Judiciary Core Active

              </div>

              <div
                className='
                flex
                items-center
                gap-2

                px-5
                py-3

                rounded-2xl

                bg-green-500/10

                border
                border-green-500/20

                text-green-400

                font-medium
                '
              >

                <CheckCircle2 size={18} />

                All Systems Operational

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className='grid grid-cols-2 gap-6 w-full xl:w-auto'>

            {/* AI */}
            <motion.div

              whileHover={{
                y: -5,
              }}

              className='
              relative

              overflow-hidden

              min-w-[150px]

              rounded-[30px]

              border
              border-white/10

              bg-white/[0.04]

              p-6
              '
            >

              <div
                className='
                absolute
                top-[-60px]
                right-[-40px]

                w-[140px]
                h-[140px]

                bg-yellow-500/10

                rounded-full

                blur-3xl
                '
              />

              <div className='relative z-10'>

                <div className='flex items-center justify-between'>

                  <BrainCircuit
                    size={30}
                    className='text-yellow-400'
                  />

                  <ArrowUpRight
                    size={18}
                    className='text-yellow-400'
                  />

                </div>

                <h2 className='text-5xl font-black text-white mt-6'>
                  97%
                </h2>

                <p className='text-slate-400 mt-2'>
                  AI Accuracy
                </p>

              </div>

            </motion.div>

            {/* SECURITY */}
            <motion.div

              whileHover={{
                y: -5,
              }}

              className='
              relative

              overflow-hidden

              min-w-[140px]

              rounded-[30px]

              border
              border-green-500/20

              bg-green-500/10

              p-6
              '
            >

              <div className='relative z-10'>

                <div className='flex items-center justify-between'>

                  <ShieldCheck
                    size={30}
                    className='text-green-400'
                  />

                  <div className='w-3 h-3 rounded-full bg-green-400 animate-pulse' />

                </div>

                <h2 className='text-2xl font-black text-white mt-6'>
                  Secure
                </h2>

                <p className='text-green-400 mt-2'>
                  Judiciary Network
                </p>

              </div>

            </motion.div>

          </div>

        </div>

      </div>

      {/* =========================
          STATS
      ========================== */}

      <div
        className='
        grid
        grid-cols-1
        sm:grid-cols-2
        xl:grid-cols-4

        gap-8

        mt-10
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
                delay: index * 0.08,
              }}

              whileHover={{
                y: -6,
                scale: 1.01,
              }}

              className='
              relative

              overflow-hidden

              rounded-[25px]

              border
              border-white/10

              bg-[#0B1120]/85

              backdrop-blur-3xl

              p-2
              '
            >

              {/* GLOW */}
              <div
                className={`
                
                absolute
                top-[-80px]
                right-[-70px]

                w-[180px]
                h-[180px]

                rounded-full

                blur-3xl

                opacity-20

                bg-gradient-to-r
                ${item.color}
                
                `}
              />

              <div className='relative z-5'>

                {/* TOP */}
                <div className='flex items-start justify-between'>

                  <div>

                    <p className='text-slate-400 text-sm'>
                      {item.title}
                    </p>

                    <h2 className='text-5xl font-black text-white mt-4'>
                      {item.value}
                    </h2>

                  </div>

                  <div
                    className={`
                    
                    w-16
                    h-16

                    rounded-3xl

                    bg-gradient-to-r
                    ${item.color}

                    flex
                    items-center
                    justify-center

                    text-black
                    `}
                  >

                    <Icon size={28} />

                  </div>

                </div>

                {/* BOTTOM */}
                <div className='flex items-center justify-between mt-8'>

                  <span className='text-green-400 font-semibold'>
                    {item.growth}
                  </span>

                  <span className='text-slate-500 text-sm'>
                    This Month
                  </span>

                </div>

              </div>

            </motion.div>

          )
        })}

      </div>

      {/* =========================
          QUICK ACTIONS
      ========================== */}

      <div className='mt-10'>

        <div className='flex items-center gap-3 mb-6'>

          <Sparkles className='text-yellow-400' />

          <h2 className='text-3xl font-black text-white'>
            Quick Actions
          </h2>

        </div>

        <div
          className='
          grid
          grid-cols-1
          md:grid-cols-3

          gap-6
          '
        >

          {quickActions.map((item, index) => {

            const Icon = item.icon

            return (

              <motion.button

                key={index}

                whileHover={{
                  y: -5,
                }}

                whileTap={{
                  scale: 0.98,
                }}

                className='
                relative

                overflow-hidden

                rounded-[32px]

                border
                border-white/10

                bg-[#0B1120]/80

                backdrop-blur-3xl

                p-6

                text-left
                '
              >

                <div
                  className={`
                  
                  absolute
                  top-[-80px]
                  right-[-60px]

                  w-[180px]
                  h-[180px]

                  rounded-full

                  blur-3xl

                  opacity-20

                  bg-gradient-to-r
                  ${item.color}
                  
                  `}
                />

                <div className='relative z-10'>

                  <div
                    className={`
                    
                    w-16
                    h-16

                    rounded-3xl

                    bg-gradient-to-r
                    ${item.color}

                    flex
                    items-center
                    justify-center

                    text-black
                    `}
                  >

                    <Icon size={28} />

                  </div>

                  <h3 className='text-2xl font-bold text-white mt-6'>
                    {item.title}
                  </h3>

                  <div className='flex items-center gap-2 mt-4 text-yellow-400 font-medium'>

                    Open Module

                    <ChevronRight size={18} />

                  </div>

                </div>

              </motion.button>

            )
          })}

        </div>

      </div>

      {/* =========================
          CHARTS
      ========================== */}

      <div
        className='
        grid
        grid-cols-1
        2xl:grid-cols-3

        gap-6

        mt-10
        '
      >

        <CaseTrendChart />

        <FIRStatsChart />

        <EvidenceChart />

      </div>

      {/* =========================
          BOTTOM SECTION
      ========================== */}

      <div
        className='
        grid
        grid-cols-1
        xl:grid-cols-12

        gap-6

        mt-10
        '
      >

        {/* RECENT CASES */}
        <div className='xl:col-span-7'>

          <div
            className='
            rounded-[38px]

            border
            border-white/10

            bg-[#0B1120]/85

            backdrop-blur-3xl

            p-7
            '
          >

            {/* HEADER */}
            <div className='flex items-center justify-between mb-8'>

              <div>

                <div className='flex items-center gap-3'>

                  <TrendingUp className='text-yellow-400' />

                  <h2 className='text-3xl font-black text-white'>
                    Recent Cases
                  </h2>

                </div>

                <p className='text-slate-500 mt-2'>
                  AI monitored judiciary workflow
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

                bg-white/[0.04]

                border
                border-white/10

                text-sm
                font-semibold

                hover:bg-white/[0.08]

                transition-all
                '
              >

                View All

                <ChevronRight size={16} />

              </button>

            </div>

            {/* LIST */}
            <div className='space-y-5'>

              {recentCases.map((item, index) => (

                <motion.div

                  key={index}

                  whileHover={{
                    y: -3,
                  }}

                  className='
                  rounded-[30px]

                  border
                  border-white/10

                  bg-white/[0.03]

                  p-6
                  '
                >

                  <div className='flex flex-col md:flex-row items-start md:items-center justify-between gap-6'>

                    <div>

                      <h3 className='text-2xl font-bold text-white'>
                        {item.title}
                      </h3>

                      <p className='text-slate-400 mt-3'>
                        {item.court}
                      </p>

                    </div>

                    <div className='flex flex-col items-start md:items-end gap-3'>

                      <span className={`${item.color} font-semibold`}>
                        {item.status}
                      </span>

                      <span className='text-slate-500 text-sm'>
                        Case ID : {item.id}
                      </span>

                    </div>

                  </div>

                </motion.div>

              ))}

            </div>

          </div>

        </div>

        {/* COURT UPDATES */}
        <div className='xl:col-span-5'>

          <div
            className='
            rounded-[38px]

            border
            border-white/10

            bg-[#0B1120]/85

            backdrop-blur-3xl

            p-7

            h-full
            '
          >

            {/* HEADER */}
            <div className='mb-8'>

              <div className='flex items-center gap-3'>

                <Bell className='text-yellow-400' />

                <h2 className='text-3xl font-black text-white'>
                  Court Updates
                </h2>

              </div>

              <p className='text-slate-500 mt-2'>
                Live judiciary notifications
              </p>

            </div>

            {/* LIST */}
            <div className='space-y-5'>

              {updates.map((item, index) => {

                const Icon = item.icon

                return (

                  <motion.div

                    key={index}

                    whileHover={{
                      x: 4,
                    }}

                    className='
                    flex
                    items-start
                    gap-5

                    rounded-[28px]

                    border
                    border-white/10

                    bg-white/[0.03]

                    p-5
                    '
                  >

                    <div
                      className={`
                      
                      w-14
                      h-14

                      rounded-2xl

                      flex
                      items-center
                      justify-center

                      ${item.color}
                      
                      `}
                    >

                      <Icon size={24} />

                    </div>

                    <div>

                      <h3 className='text-xl font-bold text-white'>
                        {item.title}
                      </h3>

                      <p className='text-slate-400 text-sm leading-7 mt-3'>
                        {item.desc}
                      </p>

                    </div>

                  </motion.div>

                )
              })}

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  )

}