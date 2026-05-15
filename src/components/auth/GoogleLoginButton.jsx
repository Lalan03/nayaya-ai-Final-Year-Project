import { FcGoogle } from 'react-icons/fc'

import {
  ShieldCheck,
  Sparkles,
} from 'lucide-react'

import { motion } from 'framer-motion'

import { useAuth } from '../../context/AuthContext'

const GoogleLoginButton = () => {

  const { loginWithGoogle } = useAuth()

  return (

    <div className='relative overflow-hidden rounded-[28px]'>

      {/* Glow */}
      <div className='absolute inset-0 bg-gradient-to-r from-yellow-500/10 to-orange-500/10 blur-2xl opacity-60' />

      <motion.button
        whileHover={{
          scale: 1.02,
        }}
        whileTap={{
          scale: 0.98,
        }}
        onClick={loginWithGoogle}
        className='group relative w-full overflow-hidden rounded-[24px] border border-white/10 bg-white text-black px-6 py-4 shadow-[0_10px_40px_rgba(255,255,255,0.15)] transition-all duration-300 hover:shadow-[0_10px_50px_rgba(255,255,255,0.25)]'
      >

        {/* Shine Effect */}
        <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full' />

        <div className='relative z-10 flex items-center justify-between'>

          {/* Left */}
          <div className='flex items-center gap-4'>

            {/* Google Icon */}
            <div className='w-12 h-12 rounded-2xl bg-slate-100 flex items-center justify-center shadow-inner'>

              <FcGoogle size={28} />

            </div>

            {/* Text */}
            <div className='text-left'>

              <h3 className='font-bold text-lg flex items-center gap-2'>

                Continue with Google

                <Sparkles
                  size={16}
                  className='text-yellow-500'
                />

              </h3>

              <p className='text-sm text-slate-500 mt-1'>
                Secure judiciary authentication
              </p>

            </div>

          </div>

          {/* Right Badge */}
          <div className='hidden sm:flex items-center gap-2 px-3 py-2 rounded-full bg-green-100 text-green-700 text-xs font-semibold border border-green-200'>

            <ShieldCheck size={14} />

            Secure

          </div>

        </div>

      </motion.button>

    </div>

  )
}

export default GoogleLoginButton