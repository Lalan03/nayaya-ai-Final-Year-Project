import {
  MessageSquare,
  Clock3,
  ChevronRight,
  Search,
  Sparkles,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function ChatHistory() {

  const chats = [
    {
      title: 'Property Dispute',
      time: '10 mins ago',
      category: 'Civil',
    },
    {
      title: 'Cyber Crime FIR',
      time: '25 mins ago',
      category: 'Cyber',
    },
    {
      title: 'Contract Case',
      time: '1 hour ago',
      category: 'Corporate',
    },
    {
      title: 'Bail Procedure',
      time: '2 hours ago',
      category: 'Criminal',
    },
    {
      title: 'Consumer Complaint',
      time: 'Yesterday',
      category: 'Consumer',
    },
  ]

  return (

    <div
      className='
      relative

      overflow-hidden

      rounded-[28px]

      border
      border-white/[0.06]

      bg-[#081120]/95

      backdrop-blur-3xl

      shadow-[0_10px_50px_rgba(0,0,0,0.35)]

      p-5

      h-[calc(100vh-110px)]

      flex
      flex-col
      '
    >

      {/* BACKGROUND */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>

        <div className='absolute top-[-100px] right-[-80px] w-[220px] h-[220px] bg-yellow-500/10 rounded-full blur-3xl' />

      </div>

      {/* HEADER */}
      <div
        className='
        relative
        z-10

        flex
        items-center
        justify-between

        mb-5
        '
      >



      </div>

      {/* SEARCH */}
      <div className='relative mb-5 z-10'>

        <Search
          size={16}
          className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-500'
        />

        <input
          type='text'
          placeholder='Search chats...'

          className='
          w-full
          h-11

          rounded-2xl

          bg-white/[0.03]

          border
          border-white/[0.06]

          pl-11
          pr-4

          text-sm
          text-white

          placeholder:text-slate-500

          outline-none

          focus:border-yellow-500/30

          transition-all
          '
        />

      </div>

      {/* CHAT LIST */}
      <div
        className='
        relative
        z-10

        flex-1

        overflow-y-auto

        space-y-3

        pr-1
        '
      >

        {chats.map((chat, index) => (

          <motion.div
            key={index}

            whileHover={{
              y: -2,
            }}

            transition={{
              duration: 0.2,
            }}

            className='
            group

            relative

            overflow-hidden

            rounded-2xl

            border
            border-white/[0.06]

            bg-white/[0.03]

            hover:border-yellow-500/20

            transition-all

            cursor-pointer

            p-4
            '
          >

            {/* HOVER GLOW */}
            <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-all bg-gradient-to-r from-yellow-500/[0.03] to-orange-500/[0.03]' />

            <div
              className='
              relative
              z-10

              flex
              items-start
              justify-between

              gap-3
              '
            >

              {/* LEFT */}
              <div className='flex gap-3'>

                {/* ICON */}
                <div
                  className='
                  w-11
                  h-11

                  rounded-2xl

                  bg-gradient-to-r
                  from-yellow-500
                  to-orange-400

                  flex
                  items-center
                  justify-center

                  text-black

                  shrink-0

                  shadow-lg
                  shadow-yellow-500/10
                  '
                >

                  <MessageSquare size={17} />

                </div>

                {/* CONTENT */}
                <div>

                  <h3
                    className='
                    text-white

                    font-semibold

                    text-[15px]

                    group-hover:text-yellow-400

                    transition-all
                    '
                  >

                    {chat.title}

                  </h3>

                  <div
                    className='
                    flex
                    items-center
                    gap-2

                    mt-2

                    text-xs
                    text-slate-500
                    '
                  >

                    <Clock3 size={12} />

                    {chat.time}

                  </div>

                  <div
                    className='
                    inline-flex

                    mt-3

                    px-3
                    py-1

                    rounded-full

                    bg-white/[0.03]

                    border
                    border-white/[0.06]

                    text-[11px]
                    text-slate-300
                    '
                  >

                    {chat.category}

                  </div>

                </div>

              </div>

              {/* RIGHT */}
              <ChevronRight
                size={18}
                className='text-slate-500 group-hover:text-yellow-400 transition-all mt-1'
              />

            </div>

          </motion.div>

        ))}

      </div>

      {/* FOOTER */}
      <div
        className='
        relative
        z-10

        mt-5
        pt-4

        border-t
        border-white/[0.06]

        flex
        items-center
        justify-between

        text-xs
        '
      >

        <span className='text-slate-500'>
          Total Chats
        </span>

        <span className='text-yellow-400 font-semibold'>
          {chats.length}
        </span>

      </div>

    </div>

  )

}