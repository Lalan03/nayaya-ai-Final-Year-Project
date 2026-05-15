import {
  Filter,
  Search,
  ShieldCheck,
  Sparkles,
  Plus,
  Activity,
} from 'lucide-react'

import { motion } from 'framer-motion'

import FIRCard from './FIRCard'

export default function FIRDashboard() {

  const firs = [
    {
      title: 'Cyber Fraud FIR',
      date: '15 May 2026',
      status: 'Approved',
      complainant: 'Rahul Sharma',
    },

    {
      title: 'Property Dispute FIR',
      date: '12 May 2026',
      status: 'Pending',
      complainant: 'Ananya Verma',
    },

    {
      title: 'Financial Scam FIR',
      date: '10 May 2026',
      status: 'Approved',
      complainant: 'Rohit Mehta',
    },

    {
      title: 'Domestic Violence FIR',
      date: '08 May 2026',
      status: 'Rejected',
      complainant: 'Priya Singh',
    },
  ]

  const stats = [
    {
      title: 'Total',
      value: '248',
      color: 'yellow',
    },

    {
      title: 'Approved',
      value: '186',
      color: 'green',
    },

    {
      title: 'Pending',
      value: '42',
      color: 'orange',
    },

    {
      title: 'Rejected',
      value: '20',
      color: 'red',
    },
  ]

  return (

    <div className='space-y-5'>

      {/* HEADER */}
      <div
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

          <div className='flex flex-col xl:flex-row xl:items-center justify-between gap-5'>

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

                <ShieldCheck size={20} />

              </div>

              {/* TEXT */}
              <div>

                <h1
                  className='
                  text-[24px]
                  font-bold

                  text-white

                  flex
                  items-center
                  gap-2
                  '
                >

                  FIR Dashboard

                  <Sparkles
                    size={15}
                    className='text-yellow-400'
                  />

                </h1>

                <p className='text-slate-500 text-xs mt-1'>
                  FIR tracking and legal analytics
                </p>

              </div>

            </div>

            {/* ACTIONS */}
            <div className='flex flex-col sm:flex-row gap-3 w-full xl:w-auto'>

              {/* SEARCH */}
              <div className='relative w-full sm:w-[260px]'>

                <Search
                  size={15}
                  className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-500'
                />

                <input
                  type='text'
                  placeholder='Search FIR...'
                  className='
                  w-full
                  h-11

                  rounded-xl

                  bg-white/[0.03]

                  border
                  border-white/[0.06]

                  pl-10
                  pr-4

                  text-sm
                  text-white

                  placeholder:text-slate-500

                  outline-none

                  focus:border-yellow-500/20

                  transition-all
                  '
                />

              </div>

              {/* FILTER */}
              <button
                className='
                h-11

                px-4

                rounded-xl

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

                <Filter size={14} />

                Filter

              </button>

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

                px-5

                rounded-xl

                bg-gradient-to-r
                from-yellow-500
                to-orange-400

                text-black

                text-sm
                font-semibold

                flex
                items-center
                justify-center
                gap-2
                '
              >

                <Plus size={15} />

                New FIR

              </motion.button>

            </div>

          </div>

        </div>

      </div>

      {/* STATS */}
      <div className='grid grid-cols-2 xl:grid-cols-4 gap-4'>

        {stats.map((item, index) => (

          <motion.div
            key={index}

            whileHover={{
              y: -2,
            }}

            className='
            relative

            overflow-hidden

            rounded-[20px]

            border
            border-white/[0.06]

            bg-[#081120]/95

            backdrop-blur-2xl

            p-4
            '
          >

            {/* GLOW */}
            <div
              className={`
              absolute
              top-[-40px]
              right-[-30px]

              w-24
              h-24

              rounded-full
              blur-3xl

              ${
                item.color === 'yellow'
                  ? 'bg-yellow-500/10'
                  : item.color === 'green'
                  ? 'bg-green-500/10'
                  : item.color === 'orange'
                  ? 'bg-orange-500/10'
                  : 'bg-red-500/10'
              }
              `}
            />

            <div className='relative z-10'>

              {/* TOP */}
              <div className='flex items-center justify-between'>

                <p className='text-slate-500 text-xs'>
                  {item.title}
                </p>

                <Activity
                  size={13}
                  className='text-green-400'
                />

              </div>

              {/* VALUE */}
              <h2 className='text-white text-3xl font-bold mt-3'>
                {item.value}
              </h2>

            </div>

          </motion.div>

        ))}

      </div>

      {/* FIR LIST */}
      <div className='grid grid-cols-1 xl:grid-cols-2 gap-4'>

        {firs.map((fir, index) => (

          <FIRCard
            key={index}
            title={fir.title}
            date={fir.date}
            status={fir.status}
            complainant={fir.complainant}
            onView={() =>
              console.log('View FIR')
            }
          />

        ))}

      </div>

    </div>

  )

}