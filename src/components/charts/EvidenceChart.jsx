import {
  BarChart,
  Bar,
  XAxis,
  ResponsiveContainer,
  CartesianGrid,
  Cell,
  Tooltip,
} from 'recharts'

import {
  ShieldCheck,
  ScanSearch,
  CheckCircle2,
} from 'lucide-react'

import { motion } from 'framer-motion'

const data = [
  {
    name: 'Docs',
    score: 95,
  },

  {
    name: 'Witness',
    score: 55,
  },

  {
    name: 'Email',
    score: 75,
  },

  {
    name: 'CCTV',
    score: 88,
  },

  {
    name: 'Audio',
    score: 62,
  },
]

const colors = [
  '#FBBF24',
  '#FB923C',
  '#F59E0B',
  '#FDBA74',
  '#FCD34D',
]

export default function EvidenceChart() {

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

      {/* GLOW */}
      <div
        className='
        absolute
        top-[-100px]
        left-[-70px]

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

            <ShieldCheck size={22} />

          </div>

          <div>

            <h2 className='text-2xl font-bold text-white'>
              Evidence
            </h2>

            <p className='text-slate-400 text-sm mt-1'>
              AI verification
            </p>

          </div>

        </div>

        {/* BADGE */}
        <div
          className='
          px-3
          py-2

          rounded-2xl

          bg-green-500/10

          border
          border-green-500/20

          text-green-400

          text-sm
          font-semibold
          '
        >

          Verified

        </div>

      </div>

      {/* CHART */}
      <div
        className='
        h-[185px]

        relative
        z-10
        '
      >

        <ResponsiveContainer
          width='100%'
          height='100%'
        >

          <BarChart
            data={data}
            barCategoryGap={18}
          >

            {/* GRID */}
            <CartesianGrid
              vertical={false}
              stroke='rgba(255,255,255,0.05)'
              strokeDasharray='4 4'
            />

            {/* X AXIS */}
            <XAxis
              dataKey='name'
              stroke='#64748B'
              axisLine={false}
              tickLine={false}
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
                fill:
                  'rgba(255,255,255,0.03)',
              }}
            />

            {/* BARS */}
            <Bar
              dataKey='score'
              radius={[12, 12, 0, 0]}
            >

              {data.map((item, index) => (

                <Cell
                  key={index}
                  fill={colors[index]}
                />

              ))}

            </Bar>

          </BarChart>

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
            Best Match
          </p>

          <h3 className='text-2xl font-black text-white mt-1'>
            Docs 95%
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

          <ScanSearch size={15} />

          Scanner Active

        </div>

      </div>

    </motion.div>

  )

}