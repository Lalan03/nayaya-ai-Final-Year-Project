import DashboardLayout from '../layouts/DashboardLayout'

import ChatBox from '../components/assistant/ChatBox'
import ChatHistory from '../components/assistant/ChatHistory'
import SuggestedPrompts from '../components/assistant/SuggestedPrompts'

import GradientHeading from '../components/ui/GradientHeading'

import {
  Sparkles,
  ShieldCheck,
  BrainCircuit,
  Scale,
  FileSearch,
  MessageSquareText,
  Wand2,
  ChevronRight,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function AssistantPage() {

  const features = [
    {
      title: 'AI Research',
      description:
        'Instant IPC and judiciary analysis.',
      icon: BrainCircuit,
    },

    {
      title: 'Judgement AI',
      description:
        'Smart legal recommendations.',
      icon: Scale,
    },

    {
      title: 'Case Summary',
      description:
        'Summarize FIRs and evidence files.',
      icon: FileSearch,
    },

    {
      title: 'Draft Generator',
      description:
        'Create petitions and notices.',
      icon: Wand2,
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

        rounded-[28px]

        border
        border-white/[0.06]

        bg-[#081120]/95

        backdrop-blur-3xl

        p-5
        md:p-6
        '
      >

        {/* GLOW */}
        <div className='absolute top-[-120px] left-[-80px] w-[240px] h-[240px] bg-yellow-500/10 blur-3xl rounded-full pointer-events-none' />

        <div className='absolute bottom-[-120px] right-[-80px] w-[240px] h-[240px] bg-orange-500/10 blur-3xl rounded-full pointer-events-none' />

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
              title='AI Legal Assistant'
              subtitle='Smart judiciary intelligence system for legal drafting, IPC analysis, FIR summaries, evidence understanding, and legal workflows.'
              badge='Judiciary Intelligence Active'
            />

          </div>

          {/* RIGHT */}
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
            border-green-500/20

            bg-green-500/10

            p-5

            w-full
            xl:w-[320px]
            '
          >

            <div className='absolute top-[-50px] right-[-40px] w-24 h-24 bg-green-500/10 blur-3xl rounded-full' />

            <div className='relative z-10'>

              <div className='flex items-center gap-4'>

                <div
                  className='
                  w-14
                  h-14

                  rounded-2xl

                  bg-green-500/20

                  flex
                  items-center
                  justify-center

                  text-green-400
                  '
                >

                  <ShieldCheck size={28} />

                </div>

                <div>

                  <h3 className='text-2xl font-bold text-white'>
                    AI Status
                  </h3>

                  <p className='text-green-400 text-sm mt-1'>
                    Systems operational
                  </p>

                </div>

              </div>

              <div className='mt-5'>

                <div className='flex items-center justify-between mb-2'>

                  <span className='text-slate-400 text-sm'>
                    Accuracy
                  </span>

                  <span className='text-white font-bold'>
                    97%
                  </span>

                </div>

                <div className='w-full h-2 rounded-full bg-black/30 overflow-hidden'>

                  <div className='h-full w-[97%] rounded-full bg-gradient-to-r from-green-400 to-emerald-500' />

                </div>

              </div>

            </div>

          </motion.div>

        </div>

      </div>

      {/* =========================
          FEATURES
      ========================== */}

      <div
        className='
        grid
        grid-cols-1
        md:grid-cols-2
        xl:grid-cols-4

        gap-5

        mt-8
        '
      >

        {features.map((feature, index) => {

          const Icon = feature.icon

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

              <div className='absolute top-[-70px] right-[-50px] w-32 h-32 bg-yellow-500/10 blur-3xl rounded-full' />

              <div className='relative z-10'>

                {/* ICON */}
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

                  <Icon size={24} />

                </div>

                {/* TEXT */}
                <h3 className='text-[20px] font-bold text-white mt-5'>
                  {feature.title}
                </h3>

                <p className='text-slate-400 text-sm leading-7 mt-3'>
                  {feature.description}
                </p>

                {/* FOOTER */}
                <div className='mt-5 flex items-center gap-2 text-yellow-400 text-sm font-semibold'>

                  Explore

                  <ChevronRight size={15} />

                </div>

              </div>

            </motion.div>

          )

        })}

      </div>

      {/* =========================
          PROMPTS
      ========================== */}

      <motion.div

        initial={{
          opacity: 0,
          y: 20,
        }}

        animate={{
          opacity: 1,
          y: 0,
        }}

        className='mt-8'
      >

        <div className='flex items-center gap-3 mb-5'>

          {/* <Sparkles
            size={18}
            className='text-yellow-400'
          /> */}

          {/* <h2 className='text-[26px] font-bold text-white'>
            Suggested Prompts
          </h2> */}

        </div>

        <SuggestedPrompts />

      </motion.div>

      {/* =========================
          MAIN CHAT SECTION
      ========================== */}

      <div
        className='
        grid
        grid-cols-1
        2xl:grid-cols-12

        gap-5

        mt-8
        '
      >

        {/* CHAT HISTORY */}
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

            rounded-[28px]

            border
            border-white/[0.06]

            bg-[#081120]/95

            backdrop-blur-3xl

            shadow-[0_10px_50px_rgba(0,0,0,0.35)]

            h-[calc(100vh-170px)]
            '
          >

            {/* HEADER */}
            <div
              className='
              flex
              items-center
              gap-3

              px-5
              py-5

              border-b
              border-white/[0.06]
              '
            >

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
                '
              >

                <MessageSquareText size={18} />

              </div>

              <div>

                <h3 className='text-[22px] font-bold text-white'>
                  Recent Chats
                </h3>

                <p className='text-slate-500 text-xs mt-1'>
                  AI conversations
                </p>

              </div>

            </div>

            {/* CHAT HISTORY */}
            <div className='h-[calc(100%-82px)] p-4'>

              <ChatHistory />

            </div>

          </div>

        </motion.div>

        {/* CHAT BOX */}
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

            rounded-[28px]

            border
            border-white/[0.06]

            bg-[#081120]/95

            backdrop-blur-3xl

            shadow-[0_10px_50px_rgba(0,0,0,0.35)]

            h-[calc(100vh-170px)]
            '
          >

            {/* GLOW */}
            <div className='absolute top-[-100px] right-[-80px] w-[220px] h-[220px] bg-yellow-500/10 rounded-full blur-3xl' />

            {/* CHAT */}
            <div
              className='
              relative
              z-10

              h-full

              p-4
              lg:p-5
              '
            >

              <ChatBox />

            </div>

          </div>

        </motion.div>

      </div>

    </DashboardLayout>

  )

}