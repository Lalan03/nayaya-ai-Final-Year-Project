import { Scale, Sparkles } from 'lucide-react'
import { motion } from 'framer-motion'

export default function Loader() {

  return (

    <div className='fixed inset-0 z-[9999] overflow-hidden bg-[#020817] flex items-center justify-center'>

      {/* BACKGROUND GLOW */}
      <div className='absolute inset-0 overflow-hidden'>

        <div className='absolute top-[-180px] left-[-120px] w-[420px] h-[420px] bg-yellow-500/10 blur-3xl rounded-full animate-pulse' />

        <div className='absolute bottom-[-180px] right-[-120px] w-[450px] h-[450px] bg-orange-500/10 blur-3xl rounded-full animate-pulse' />

      </div>

      {/* GRID */}
      <div className='absolute inset-0 opacity-[0.04] bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:45px_45px]' />

      {/* CONTENT */}
      <div className='relative z-10 flex flex-col items-center'>

        {/* OUTER RING */}
        <motion.div
          animate={{
            rotate: 360,
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: 'linear',
          }}
          className='relative flex items-center justify-center'
        >

          <div className='w-40 h-40 rounded-full border-[6px] border-yellow-500/10 border-t-yellow-400 border-r-orange-400 shadow-[0_0_60px_rgba(251,191,36,0.25)]' />

          {/* INNER GLOW */}
          <div className='absolute w-28 h-28 rounded-full bg-gradient-to-r from-yellow-500 to-orange-400 flex items-center justify-center shadow-[0_0_70px_rgba(251,191,36,0.45)]'>

            <Scale
              size={46}
              className='text-black'
            />

          </div>

          {/* FLOATING ICON */}
          <motion.div
            animate={{
              y: [-10, 10, -10],
              opacity: [0.7, 1, 0.7],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
            }}
            className='absolute -top-4 right-2 text-yellow-400'
          >

            <Sparkles size={22} />

          </motion.div>

        </motion.div>

        {/* TITLE */}
        <motion.h1
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.8,
          }}
          className='mt-12 text-6xl md:text-7xl font-black bg-gradient-to-r from-yellow-300 via-yellow-500 to-orange-400 bg-clip-text text-transparent'
        >

          Nyaya AI

        </motion.h1>

        {/* SUBTITLE */}
        <motion.p
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          transition={{
            delay: 0.3,
            duration: 0.8,
          }}
          className='mt-5 text-slate-400 text-lg md:text-xl text-center max-w-xl leading-8'
        >

          Initializing AI powered judicial intelligence,
          secure legal workflows, and next generation
          digital court systems...

        </motion.p>

        {/* LOADING BAR */}
        <div className='mt-10 w-[280px] md:w-[340px] h-2 rounded-full bg-white/10 overflow-hidden border border-white/10'>

          <motion.div
            initial={{
              x: '-100%',
            }}
            animate={{
              x: '100%',
            }}
            transition={{
              duration: 1.6,
              repeat: Infinity,
              ease: 'linear',
            }}
            className='w-1/2 h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full'
          />

        </div>

        {/* STATUS */}
        <motion.div
          animate={{
            opacity: [0.5, 1, 0.5],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className='mt-6 text-sm tracking-[0.25em] uppercase text-yellow-400'
        >

          Secure Judiciary Network Active

        </motion.div>

      </div>

    </div>
  )
}