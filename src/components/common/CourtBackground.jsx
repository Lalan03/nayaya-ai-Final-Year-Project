import {
  Scale,
  Sparkles,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function CourtBackground() {

  return (

    <div className='fixed inset-0 -z-10 overflow-hidden bg-[#020817]'>

      {/* MAIN DARK GRADIENT */}
      <div className='absolute inset-0 bg-gradient-to-br from-[#020817] via-[#0B1120] to-[#111827]' />

      {/* GRID */}
      <div className='absolute inset-0 opacity-[0.05] bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)] bg-[size:50px_50px]' />

      {/* GOLD GLOW */}
      <motion.div
        animate={{
          x: [0, 40, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className='absolute top-[-180px] left-[-120px] w-[550px] h-[550px] bg-yellow-500/15 blur-[150px] rounded-full'
      />

      {/* ORANGE GLOW */}
      <motion.div
        animate={{
          x: [0, -30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className='absolute bottom-[-220px] right-[-120px] w-[600px] h-[600px] bg-orange-500/10 blur-[170px] rounded-full'
      />

      {/* BLUE GLOW */}
      <motion.div
        animate={{
          x: [0, 20, 0],
          y: [0, -30, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className='absolute top-[30%] right-[10%] w-[400px] h-[400px] bg-sky-500/10 blur-[140px] rounded-full'
      />

      {/* COURT ICON */}
      <motion.div
        initial={{
          opacity: 0,
          scale: 0.8,
        }}
        animate={{
          opacity: 0.05,
          scale: 1,
        }}
        transition={{
          duration: 2,
        }}
        className='absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2'
      >

        <Scale
          size={320}
          className='text-yellow-500'
        />

      </motion.div>

      {/* FLOATING PARTICLES */}
      <motion.div
        animate={{
          y: [0, -20, 0],
        }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className='absolute top-[18%] left-[22%] text-yellow-400/20'
      >

        <Sparkles size={26} />

      </motion.div>

      <motion.div
        animate={{
          y: [0, 15, 0],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className='absolute bottom-[22%] right-[18%] text-orange-400/20'
      >

        <Sparkles size={20} />

      </motion.div>

      <motion.div
        animate={{
          y: [0, -15, 0],
        }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
        className='absolute top-[40%] right-[30%] text-sky-400/20'
      >

        <Sparkles size={18} />

      </motion.div>

      {/* VIGNETTE */}
      <div className='absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_35%,rgba(0,0,0,0.7)_100%)]' />

    </div>

  )
}