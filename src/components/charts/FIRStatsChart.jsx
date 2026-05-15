import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

import {
  FileText,
  Activity,
  ShieldCheck,
} from 'lucide-react'

import { motion } from 'framer-motion'

const data = [
  {
    name: 'Cyber',
    value: 45,
  },

  {
    name: 'Property',
    value: 30,
  },

  {
    name: 'Fraud',
    value: 25,
  },
]

const COLORS = [
  '#FBBF24',
  '#FB923C',
  '#38BDF8',
]

export default function FIRStatsChart() {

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
        bottom-[-100px]
        right-[-70px]

        w-[220px]
        h-[220px]

        bg-sky-500/10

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

        mb-4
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

            <FileText size={22} />

          </div>

          <div>

            <h2 className='text-2xl font-bold text-white'>
              FIR Stats
            </h2>

            <p className='text-slate-400 text-sm mt-1'>
              Live analytics
            </p>

          </div>

        </div>

        {/* BADGE */}
        <div
          className='
          flex
          items-center
          gap-2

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

          <Activity size={14} />

          Live

        </div>

      </div>

      {/* CHART */}
      <div
        className='
        relative
        z-10

        h-[170px]
        '
      >

        <ResponsiveContainer
          width='100%'
          height='100%'
        >

          <PieChart>

            <Pie
              data={data}
              dataKey='value'
              innerRadius={50}
              outerRadius={78}
              paddingAngle={4}
              stroke='transparent'
            >

              {data.map((item, index) => (

                <Cell
                  key={index}
                  fill={COLORS[index]}
                />

              ))}

            </Pie>

            <Tooltip

              contentStyle={{
                background:
                  'rgba(15,23,42,0.95)',

                border:
                  '1px solid rgba(255,255,255,0.08)',

                borderRadius: '14px',

                color: '#fff',
              }}

            />

          </PieChart>

        </ResponsiveContainer>

      </div>

      {/* FOOTER */}
      <div
        className='
        relative
        z-10

        grid
        grid-cols-3

        gap-3

        mt-4
        '
      >

        {data.map((item, index) => (

          <div
            key={index}

            className='
            rounded-2xl

            border
            border-white/10

            bg-white/[0.03]

            p-3

            text-center
            '
          >

            <div
              className='
              w-3
              h-3

              rounded-full

              mx-auto
              mb-2
              '
              style={{
                background:
                  COLORS[index],
              }}
            />

            <h3 className='text-lg font-bold text-white'>
              {item.value}%
            </h3>

            <p className='text-slate-500 text-xs mt-1'>
              {item.name}
            </p>

          </div>

        ))}

      </div>

      {/* STATUS */}
      <div
        className='
        absolute
        top-5
        right-5

        hidden
        lg:flex

        items-center
        gap-2

        text-green-400
        '
      >

        <ShieldCheck size={15} />

        <div className='w-2 h-2 rounded-full bg-green-400 animate-pulse' />

      </div>

    </motion.div>

  )

}