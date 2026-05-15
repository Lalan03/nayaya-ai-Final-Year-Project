import { Link } from 'react-router-dom'

import {
  Scale,
  ShieldCheck,
  FileText,
  ArrowRight,
  BrainCircuit,
  Gavel,
  Sparkles,
  ChevronRight,
  Play,
  Shield,
  Globe,
  Activity,
} from 'lucide-react'

import { motion } from 'framer-motion'

import Footer from '../components/common/Footer'
import CourtBackground from '../components/common/CourtBackground'

export default function LandingPage() {

  const features = [
    {
      title: 'AI Judge Bench',
      description:
        'Advanced judiciary intelligence for verdict analysis, rebuttal detection, and legal reasoning.',
      icon: Scale,
    },
    {
      title: 'Digital FIR System',
      description:
        'AI powered FIR registration, investigation tracking, and complaint management platform.',
      icon: FileText,
    },
    {
      title: 'Secure Judiciary',
      description:
        'End-to-end encrypted legal workflows and secure digital courtroom infrastructure.',
      icon: ShieldCheck,
    },
  ]

  const stats = [
    {
      title: 'AI Accuracy',
      value: '97%',
      icon: BrainCircuit,
    },
    {
      title: 'Cases Processed',
      value: '12K+',
      icon: Gavel,
    },
    {
      title: 'Secure Systems',
      value: '100%',
      icon: Shield,
    },
    {
      title: 'Active Courts',
      value: '245',
      icon: Globe,
    },
  ]

  return (

    <div
      className='
      relative

      min-h-screen
      overflow-x-hidden

      bg-[#030712]

      text-white
      '
    >

      {/* BACKGROUND */}
      <CourtBackground />

      {/* GRID */}
      <div
        className='
        absolute
        inset-0

        opacity-[0.03]

        bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)]

        bg-[size:45px_45px]
        '
      />

      {/* =========================
          HEADER
      ========================== */}

      <header
        className='
        sticky
        top-0

        z-50

        border-b
        border-white/5

        bg-[#030712]/80
        backdrop-blur-2xl
        '
      >

        <div
          className='
          max-w-7xl
          mx-auto

          px-5
          lg:px-8

          h-[78px]

          flex
          items-center
          justify-between
          '
        >

          {/* LOGO */}
          <motion.div
            initial={{
              opacity: 0,
              y: -10,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            className='flex items-center gap-4'
          >

            <Link
              to='/'
              className='flex items-center gap-4'
            >

              <div
                className='
                w-12
                h-12

                rounded-2xl

                bg-gradient-to-r
                from-[#C89B3C]
                to-[#FF9933]

                flex
                items-center
                justify-center

                text-black

                shadow-[0_0_30px_rgba(251,191,36,0.30)]
                '
              >

                <Scale size={24} />

              </div>

              <div>

                <h1
                  className='
                  text-2xl
                  font-black

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  bg-clip-text
                  text-transparent
                  '
                >

                  Nyaya AI

                </h1>

                <p className='text-slate-500 text-sm'>
                  Digital Judiciary Platform
                </p>

              </div>

            </Link>

          </motion.div>

          {/* NAV */}
          <div className='hidden lg:flex items-center gap-8'>

            <a
              href='#features'
              className='text-slate-300 hover:text-white transition'
            >
              Features
            </a>

            <a
              href='#analytics'
              className='text-slate-300 hover:text-white transition'
            >
              Analytics
            </a>

            <a
              href='#security'
              className='text-slate-300 hover:text-white transition'
            >
              Security
            </a>

          </div>

          {/* BUTTONS */}
          <div className='flex items-center gap-3'>

            <Link to='/login'>

              <button
                className='
                hidden
                md:flex

                items-center
                justify-center

                px-5
                h-11

                rounded-2xl

                border
                border-white/10

                bg-white/[0.03]

                text-white
                font-medium

                hover:border-[#C89B3C]/30
                hover:bg-white/[0.05]

                transition-all
                '
              >

                Login

              </button>

            </Link>

            <Link to='/signup'>

              <button
                className='
                flex
                items-center
                gap-3

                px-6
                h-11

                rounded-2xl

                bg-gradient-to-r
                from-[#C89B3C]
                to-[#FF9933]

                text-black
                font-bold

                shadow-[0_0_30px_rgba(251,191,36,0.30)]

                hover:scale-[1.03]

                transition-all
                '
              >

                Get Started

                <ArrowRight size={18} />

              </button>

            </Link>

          </div>

        </div>

      </header>

      {/* =========================
          HERO SECTION
      ========================== */}

      <section className='relative z-10'>

        <div
          className='
          max-w-7xl
          mx-auto

          px-5
          lg:px-8

          pt-14
          pb-16
          '
        >

          <div
            className='
            grid
            grid-cols-1
            xl:grid-cols-2

            gap-12

            items-center

            min-h-[78vh]
            '
          >

            {/* =========================
                LEFT
            ========================== */}

            <div className='max-w-3xl'>

              {/* BADGE */}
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
                inline-flex
                items-center
                gap-3

                px-5
                py-3

                rounded-full

                border
                border-[#C89B3C]/20

                bg-[#C89B3C]/10

                text-[#C89B3C]
                text-sm
                font-semibold

                backdrop-blur-xl

                mb-8
                '
              >

                <Sparkles size={16} />

                AI Powered Indian Judiciary Platform

              </motion.div>

              {/* TITLE */}
              <motion.h1
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.5,
                }}
                className='
                text-5xl
                md:text-6xl
                xl:text-7xl

                font-black

                leading-[1]

                tracking-tight
                '
              >

                Digital

                <br />

                Courtroom

                <br />

                <span
                  className='
                  bg-gradient-to-r
                  from-[#C89B3C]
                  via-[#FF9933]
                  to-[#C89B3C]

                  bg-clip-text
                  text-transparent
                  '
                >

                  For Modern India

                </span>

              </motion.h1>

              {/* SUBTITLE */}
              <motion.p
                initial={{
                  opacity: 0,
                  y: 25,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.6,
                }}
                className='
                text-lg
                md:text-xl

                text-slate-300

                leading-8

                mt-7

                max-w-3xl
                '
              >

                AI powered legal intelligence platform with
                digital courtroom workflows, FIR management,
                evidence analytics, judiciary automation,
                and intelligent legal assistance inspired by
                the Indian judicial ecosystem.

              </motion.p>

              {/* BUTTONS */}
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
                  duration: 0.7,
                }}
                className='flex flex-wrap gap-5 mt-9'
              >

                <Link to='/signup'>

                  <button
                    className='
                    group

                    flex
                    items-center
                    gap-3

                    px-8
                    py-4

                    rounded-[22px]

                    bg-gradient-to-r
                    from-[#C89B3C]
                    to-[#FF9933]

                    text-black
                    text-lg
                    font-bold

                    shadow-[0_0_35px_rgba(251,191,36,0.30)]

                    hover:scale-[1.03]

                    transition-all
                    '
                  >

                    Start Platform

                    <ArrowRight
                      size={20}
                      className='group-hover:translate-x-1 transition'
                    />

                  </button>

                </Link>

                <Link to='/dashboard'>

                  <button
                    className='
                    flex
                    items-center
                    gap-3

                    px-8
                    py-4

                    rounded-[22px]

                    border
                    border-white/10

                    bg-white/[0.03]

                    backdrop-blur-xl

                    text-lg
                    font-semibold

                    hover:border-[#C89B3C]/20
                    hover:bg-white/[0.05]

                    transition-all
                    '
                  >

                    <Play size={18} />

                    Explore Dashboard

                  </button>

                </Link>

              </motion.div>

            </div>

            {/* =========================
                RIGHT ANALYTICS
            ========================== */}

            <motion.div
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              transition={{
                duration: 0.6,
              }}
            >

              <div
                className='
                relative
                overflow-hidden

                rounded-[34px]

                border
                border-white/10

                bg-[#0B1120]/80

                backdrop-blur-3xl

                shadow-[0_10px_40px_rgba(0,0,0,0.35)]

                p-7
                '
              >

                {/* GLOW */}
                <div className='absolute top-[-100px] right-[-60px] w-[250px] h-[250px] bg-[#C89B3C]/10 blur-3xl rounded-full' />

                <div className='relative z-10'>

                  {/* HEADER */}
                  <div className='flex items-center justify-between'>

                    <div>

                      <p className='text-slate-400 text-sm'>
                        Judiciary AI Core
                      </p>

                      <h2 className='text-3xl font-black text-white mt-2'>
                        System Analytics
                      </h2>

                    </div>

                    <div className='flex items-center gap-2 text-green-400 text-sm font-semibold'>

                      <div className='w-3 h-3 rounded-full bg-green-400 animate-pulse' />

                      LIVE

                    </div>

                  </div>

                  {/* STATS */}
                  <div className='grid grid-cols-2 gap-4 mt-8'>

                    {stats.map((item, index) => {

                      const Icon = item.icon

                      return (

                        <div
                          key={index}
                          className='
                          rounded-[24px]

                          border
                          border-white/10

                          bg-white/[0.03]

                          p-5
                          '
                        >

                          <div className='flex items-center justify-between'>

                            <Icon
                              size={24}
                              className='text-[#C89B3C]'
                            />

                            <Activity
                              size={16}
                              className='text-green-400'
                            />

                          </div>

                          <h3 className='text-4xl font-black text-white mt-5'>
                            {item.value}
                          </h3>

                          <p className='text-slate-400 mt-2 text-sm'>
                            {item.title}
                          </p>

                        </div>

                      )
                    })}

                  </div>

                </div>

              </div>

            </motion.div>

          </div>

        </div>

      </section>

      {/* =========================
          FEATURES
      ========================== */}

      <section
        id='features'
        className='relative z-10 pb-16'
      >

        <div className='max-w-7xl mx-auto px-5 lg:px-8'>

          {/* HEADER */}
          <div className='text-center max-w-4xl mx-auto mb-16'>

            <div
              className='
              inline-flex
              items-center
              gap-3

              px-5
              py-3

              rounded-full

              border
              border-[#C89B3C]/20

              bg-[#C89B3C]/10

              text-[#C89B3C]
              text-sm
              font-semibold

              mb-8
              '
            >

              <Sparkles size={16} />

              Judiciary Intelligence Features

            </div>

            <h2 className='text-4xl md:text-5xl font-black text-white leading-tight'>

              Modern AI Infrastructure

              <br />

              For Indian Courts

            </h2>

            <p className='text-slate-400 text-xl leading-9 mt-8'>

              Designed for judiciary modernization with intelligent automation,
              legal intelligence, digital workflows, and secure AI systems.

            </p>

          </div>

          {/* CARDS */}
          <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8'>

            {features.map((feature, index) => {

              const Icon = feature.icon

              return (

                <motion.div
                  key={index}
                  whileHover={{
                    y: -8,
                  }}
                  className='
                  group
                  relative
                  overflow-hidden

                  rounded-[30px]

                  border
                  border-white/10

                  bg-[#0B1120]/80

                  backdrop-blur-3xl

                  shadow-[0_10px_40px_rgba(0,0,0,0.35)]

                  p-7
                  '
                >

                  {/* GLOW */}
                  <div className='absolute top-[-80px] right-[-60px] w-[220px] h-[220px] bg-[#C89B3C]/10 blur-3xl rounded-full opacity-0 group-hover:opacity-100 transition-all duration-700' />

                  <div className='relative z-10'>

                    {/* ICON */}
                    <div
                      className='
                      w-20
                      h-20

                      rounded-[24px]

                      bg-gradient-to-r
                      from-[#C89B3C]
                      to-[#FF9933]

                      flex
                      items-center
                      justify-center

                      text-black

                      shadow-[0_0_30px_rgba(251,191,36,0.30)]
                      '
                    >

                      <Icon size={34} />

                    </div>

                    {/* TEXT */}
                    <h3 className='text-2xl font-black text-white mt-8'>
                      {feature.title}
                    </h3>

                    <p className='text-slate-400 leading-8 mt-5 text-lg'>
                      {feature.description}
                    </p>

                    {/* FOOTER */}
                    <div className='mt-8 flex items-center gap-2 text-[#C89B3C] font-semibold'>

                      Explore Module

                      <ChevronRight
                        size={18}
                        className='group-hover:translate-x-1 transition'
                      />

                    </div>

                  </div>

                </motion.div>

              )
            })}

          </div>

        </div>

      </section>

      {/* =========================
          CTA
      ========================== */}

      <section className='relative z-10 pb-16'>

        <div className='max-w-7xl mx-auto px-5 lg:px-8'>

          <div
            className='
            relative
            overflow-hidden

            rounded-[32px]

            border
            border-white/10

            bg-gradient-to-r
            from-[#C89B3C]/10
            to-[#FF9933]/10

            backdrop-blur-3xl

            p-8
            md:p-12
            '
          >

            <div className='absolute top-[-120px] right-[-100px] w-[300px] h-[300px] bg-[#C89B3C]/10 blur-3xl rounded-full' />

            <div className='relative z-10 text-center max-w-4xl mx-auto'>

              <h2 className='text-4xl md:text-5xl font-black text-white leading-tight'>

                Transform Judiciary

                <br />

                With AI Intelligence

              </h2>

              <p className='text-slate-300 text-xl leading-9 mt-8'>

                Experience secure digital courtroom infrastructure,
                AI powered legal assistance, and judiciary automation
                built for modern India.

              </p>

              <div className='flex flex-wrap justify-center gap-5 mt-12'>

                <Link to='/signup'>

                  <button
                    className='
                    flex
                    items-center
                    gap-3

                    px-8
                    py-4

                    rounded-[22px]

                    bg-gradient-to-r
                    from-[#C89B3C]
                    to-[#FF9933]

                    text-black
                    text-lg
                    font-bold

                    shadow-[0_0_35px_rgba(251,191,36,0.30)]

                    hover:scale-[1.03]

                    transition-all
                    '
                  >

                    Launch Platform

                    <ArrowRight size={20} />

                  </button>

                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </div>

  )

}