import {
  AreaChart,
  Area,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  CartesianGrid,
} from 'recharts'

import {
  TrendingUp,
  ArrowUpRight,
  Activity,
} from 'lucide-react'

import { motion } from 'framer-motion'

const data = [
  { month: 'Jan', value: 30 },
  { month: 'Feb', value: 42 },
  { month: 'Mar', value: 55 },
  { month: 'Apr', value: 48 },
  { month: 'May', value: 70 },
  { month: 'Jun', value: 82 },
  { month: 'Jul', value: 76 },
]

export default function CaseTrendChart() {

  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 20,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      transition={{
        duration: 0.4,
      }}

      whileHover={{
        y: -4,
      }}

      className='
      relative

      overflow-hidden

      rounded-[28px]

      border
      border-white/10

      bg-[#081120]/95

      backdrop-blur-3xl

      p-5

      h-[390px]
      '
    >

      {/* BACKGROUND GLOW */}
      <div
        className='
        absolute
        top-[-100px]
        right-[-80px]

        w-[220px]
        h-[220px]

        bg-yellow-500/10

        rounded-full

        blur-3xl
        '
      />

      {/* GRID */}
      <div className='absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:30px_30px]' />

      {/* HEADER */}
      <div
        className='
        relative
        z-10

        flex
        items-start
        justify-between

        mb-5
        '
      >

        {/* LEFT */}
        <div className='flex items-center gap-3'>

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

            shadow-lg
            shadow-yellow-500/20
            '
          >

            <TrendingUp size={22} />

          </div>

          <div>

            <h2 className='text-2xl font-bold text-white'>
              Case Trends
            </h2>

            <p className='text-slate-400 text-sm mt-1'>
              Monthly analytics
            </p>

          </div>

        </div>

        {/* RIGHT */}
        <div
          className='
          px-3
          py-2

          rounded-2xl

          bg-green-500/10

          border
          border-green-500/20
          '
        >

          <div className='flex items-center gap-2'>

            <ArrowUpRight
              size={15}
              className='text-green-400'
            />

            <span className='text-green-400 text-sm font-semibold'>
              +18%
            </span>

          </div>

        </div>

      </div>

      {/* CHART */}
      <div
        className='
        relative
        z-10

        h-[185px]
        '
      >

        <ResponsiveContainer
          width='100%'
          height='100%'
        >

          <AreaChart data={data}>

            {/* GRADIENT */}
            <defs>

              <linearGradient
                id='caseGradient'
                x1='0'
                y1='0'
                x2='0'
                y2='1'
              >

                <stop
                  offset='0%'
                  stopColor='#FBBF24'
                  stopOpacity={0.45}
                />

                <stop
                  offset='100%'
                  stopColor='#FBBF24'
                  stopOpacity={0}
                />

              </linearGradient>

            </defs>

            {/* GRID */}
            <CartesianGrid
              vertical={false}
              stroke='rgba(255,255,255,0.05)'
              strokeDasharray='4 4'
            />

            {/* X AXIS */}
            <XAxis
              dataKey='month'
              stroke='#64748B'
              tickLine={false}
              axisLine={false}
              fontSize={12}
            />

            {/* TOOLTIP */}
            <Tooltip

              contentStyle={{
                background:
                  'rgba(15,23,42,0.95)',

                border:
                  '1px solid rgba(255,255,255,0.08)',

                borderRadius: '16px',

                color: '#fff',

                backdropFilter:
                  'blur(12px)',
              }}

              cursor={{
                stroke:
                  '#FBBF24',
                strokeWidth: 1,
              }}
            />

            {/* AREA */}
            <Area
              type='monotone'
              dataKey='value'
              stroke='#FBBF24'
              strokeWidth={3.5}
              fill='url(#caseGradient)'
              dot={{
                r: 4,
                strokeWidth: 2,
                fill: '#FBBF24',
                stroke: '#081120',
              }}
              activeDot={{
                r: 6,
                fill: '#fff',
                stroke: '#FBBF24',
                strokeWidth: 3,
              }}
            />

          </AreaChart>

        </ResponsiveContainer>

      </div>

      {/* FOOTER */}
      <div
        className='
        relative
        z-10

        flex
        items-center
        justify-between

        mt-5
        pt-4

        border-t
        border-white/10
        '
      >

        {/* LEFT */}
        <div>

          <p className='text-slate-500 text-xs'>
            Total Cases
          </p>

          <h3 className='text-2xl font-black text-white mt-1'>
            403
          </h3>

        </div>

        {/* RIGHT */}
        <div
          className='
          flex
          items-center
          gap-2

          px-3
          py-2

          rounded-2xl

          bg-yellow-500/10

          border
          border-yellow-500/20

          text-yellow-400

          text-sm
          font-semibold
          '
        >

          <Activity size={15} />

          Live Analytics

        </div>

      </div>

    </motion.div>

  )

}