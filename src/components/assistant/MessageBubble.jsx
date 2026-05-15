import {
  Bot,
  User,
  Clock3,
  ShieldCheck,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function MessageBubble({
  sender,
  text,
  time,
}) {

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
        duration: 0.3,
      }}
      className={`flex mb-6 ${
        sender === 'user'
          ? 'justify-end'
          : 'justify-start'
      }`}
    >

      <div
        className={`flex items-end gap-4 max-w-[82%] ${
          sender === 'user'
            ? 'flex-row-reverse'
            : ''
        }`}
      >

        {/* AVATAR */}
        <div
          className={`relative w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 shadow-xl ${
            sender === 'user'
              ? 'bg-gradient-to-r from-yellow-500 to-orange-400 text-black'
              : 'bg-white/10 border border-white/10 text-white backdrop-blur-xl'
          }`}
        >

          {sender === 'user'
            ? <User size={20} />
            : <Bot size={20} />
          }

          {/* Online Dot */}
          {sender !== 'user' && (
            <div className='absolute -bottom-1 -right-1 w-4 h-4 rounded-full bg-green-400 border-2 border-[#111827]' />
          )}

        </div>

        {/* MESSAGE */}
        <div
          className={`group relative overflow-hidden rounded-[28px] px-6 py-5 shadow-[0_10px_40px_rgba(0,0,0,0.25)] ${
            sender === 'user'
              ? 'bg-gradient-to-r from-yellow-500 to-orange-400 text-black rounded-br-md'
              : 'bg-white/10 border border-white/10 text-white rounded-bl-md backdrop-blur-2xl'
          }`}
        >

          {/* Glow Hover */}
          <div
            className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 ${
              sender === 'user'
                ? 'bg-white/10'
                : 'bg-gradient-to-r from-yellow-500/5 to-orange-500/5'
            }`}
          />

          <div className='relative z-10'>

            {/* AI LABEL */}
            {sender !== 'user' && (

              <div className='flex items-center gap-2 mb-3 text-yellow-400 text-xs font-semibold uppercase tracking-wider'>

                <ShieldCheck size={14} />

                Nyaya AI Assistant

              </div>

            )}

            {/* MESSAGE TEXT */}
            <p className='text-[15px] leading-relaxed whitespace-pre-line'>

              {text}

            </p>

            {/* TIME */}
            <div
              className={`flex items-center gap-1 mt-4 text-xs ${
                sender === 'user'
                  ? 'text-black/70'
                  : 'text-slate-400'
              }`}
            >

              <Clock3 size={12} />

              {time || 'Now'}

            </div>

          </div>

        </div>

      </div>

    </motion.div>

  )
}