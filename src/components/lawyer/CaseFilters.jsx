import {
  Search,
  Filter,
  Scale,
  Briefcase,
  Sparkles,
  SlidersHorizontal,
  CalendarDays,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function CaseFilters() {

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
      className='
      relative
      overflow-hidden
      rounded-[36px]
      border
      border-white/10
      bg-[#0B1120]/80
      backdrop-blur-3xl
      shadow-[0_15px_60px_rgba(0,0,0,0.35)]
      p-6
      '
    >

      {/* BACKGROUND */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>

        <div className='absolute top-[-100px] right-[-70px] w-[260px] h-[260px] bg-yellow-500/10 blur-3xl rounded-full' />

        <div className='absolute bottom-[-100px] left-[-70px] w-[240px] h-[240px] bg-orange-500/10 blur-3xl rounded-full' />

      </div>

      {/* GRID */}
      <div className='absolute inset-0 opacity-[0.03] bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)] bg-[size:40px_40px]' />

      {/* CONTENT */}
      <div className='relative z-10'>

        {/* HEADER */}
        <div className='flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 mb-8'>

          {/* LEFT */}
          <div className='flex items-center gap-4'>

            {/* ICON */}
            <div
              className='
              w-16
              h-16
              rounded-[28px]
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

              <Filter size={30} />

            </div>

            {/* TEXT */}
            <div>

              <h2
                className='
                text-4xl
                font-black
                text-white
                flex
                items-center
                gap-3
                '
              >

                Case Filters

                <Sparkles
                  size={18}
                  className='text-yellow-400'
                />

              </h2>

              <p className='text-slate-400 mt-2 text-[15px]'>

                Smart AI powered judiciary case filtering and search system.

              </p>

            </div>

          </div>

          {/* ACTION */}
          <button
            className='
            flex
            items-center
            gap-3
            px-5
            py-4
            rounded-2xl
            border
            border-white/10
            bg-white/[0.03]
            text-white
            hover:border-yellow-500/30
            transition-all
            '
          >

            <SlidersHorizontal size={18} />

            Advanced Filters

          </button>

        </div>

        {/* FILTERS */}
        <div className='grid grid-cols-1 xl:grid-cols-4 gap-5'>

          {/* SEARCH */}
          <div
            className='
            xl:col-span-2
            relative
            overflow-hidden
            rounded-[28px]
            border
            border-white/10
            bg-white/[0.03]
            '
          >

            {/* ICON */}
            <div
              className='
              absolute
              left-5
              top-1/2
              -translate-y-1/2
              text-yellow-400
              '
            >

              <Search size={20} />

            </div>

            {/* INPUT */}
            <input
              type='text'
              placeholder='Search cases, courts, hearings, IPC sections...'
              className='
              w-full
              h-16
              bg-transparent
              pl-14
              pr-5
              text-white
              placeholder:text-slate-500
              outline-none
              '
            />

          </div>

          {/* STATUS */}
          <div
            className='
            relative
            overflow-hidden
            rounded-[28px]
            border
            border-white/10
            bg-white/[0.03]
            '
          >

            {/* ICON */}
            <div
              className='
              absolute
              left-5
              top-1/2
              -translate-y-1/2
              text-green-400
              pointer-events-none
              '
            >

              <Scale size={20} />

            </div>

            {/* SELECT */}
            <select
              className='
              w-full
              h-16
              bg-transparent
              pl-14
              pr-5
              text-white
              outline-none
              appearance-none
              '
            >

              <option className='bg-[#0B1120]'>
                All Status
              </option>

              <option className='bg-[#0B1120]'>
                Open
              </option>

              <option className='bg-[#0B1120]'>
                Pending
              </option>

              <option className='bg-[#0B1120]'>
                Closed
              </option>

            </select>

          </div>

          {/* TYPE */}
          <div
            className='
            relative
            overflow-hidden
            rounded-[28px]
            border
            border-white/10
            bg-white/[0.03]
            '
          >

            {/* ICON */}
            <div
              className='
              absolute
              left-5
              top-1/2
              -translate-y-1/2
              text-orange-400
              pointer-events-none
              '
            >

              <Briefcase size={20} />

            </div>

            {/* SELECT */}
            <select
              className='
              w-full
              h-16
              bg-transparent
              pl-14
              pr-5
              text-white
              outline-none
              appearance-none
              '
            >

              <option className='bg-[#0B1120]'>
                All Types
              </option>

              <option className='bg-[#0B1120]'>
                Civil
              </option>

              <option className='bg-[#0B1120]'>
                Criminal
              </option>

              <option className='bg-[#0B1120]'>
                Corporate
              </option>

            </select>

          </div>

        </div>

        {/* QUICK FILTERS */}
        <div className='mt-8 flex flex-wrap gap-4'>

          {[
            {
              label: 'Today Hearings',
              icon: CalendarDays,
            },
            {
              label: 'High Priority',
              icon: Scale,
            },
            {
              label: 'AI Tracked',
              icon: Sparkles,
            },
          ].map((item, index) => {

            const Icon = item.icon

            return (

              <motion.button
                key={index}
                whileHover={{
                  scale: 1.04,
                }}
                whileTap={{
                  scale: 0.96,
                }}
                className='
                flex
                items-center
                gap-3
                px-5
                py-3
                rounded-2xl
                border
                border-white/10
                bg-white/[0.03]
                text-slate-300
                hover:border-yellow-500/30
                hover:text-white
                transition-all
                '
              >

                <Icon
                  size={18}
                  className='text-yellow-400'
                />

                {item.label}

              </motion.button>

            )
          })}

        </div>

      </div>

    </motion.div>
  )
}