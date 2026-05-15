import {
  Send,
  Mic,
  Paperclip,
  Sparkles,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function ChatInput({
  input,
  setInput,
  sendMessage,
}) {

  const handleKeyDown = (e) => {

    if (e.key === 'Enter') {
      sendMessage()
    }

  }

  return (

    <div className='relative overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_10px_60px_rgba(0,0,0,0.35)] p-4'>

      {/* Glow */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>

        <div className='absolute top-[-80px] left-[20%] w-[250px] h-[250px] bg-yellow-500/10 blur-3xl rounded-full' />

      </div>

      <div className='relative z-10 flex items-center gap-4'>

        {/* Attachment */}
        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          className='w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-yellow-400 hover:border-yellow-500/30 transition-all shrink-0'
        >

          <Paperclip size={22} />

        </motion.button>

        {/* Input */}
        <div className='relative flex-1'>

          <input
            value={input}
            onChange={(e) =>
              setInput(e.target.value)
            }
            onKeyDown={handleKeyDown}
            placeholder='Ask legal queries, IPC sections, FIR procedures...'
            className='w-full h-16 rounded-2xl bg-black/20 border border-white/10 pl-6 pr-16 text-white placeholder:text-slate-500 outline-none focus:border-yellow-500 focus:ring-2 focus:ring-yellow-500/10 transition-all'
          />

          {/* Mic */}
          <button className='absolute right-5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-yellow-400 transition-all'>

            <Mic size={20} />

          </button>

        </div>

        {/* Send */}
        <motion.button
          whileHover={{
            scale: 1.05,
          }}
          whileTap={{
            scale: 0.95,
          }}
          onClick={sendMessage}
          className='group relative w-16 h-16 rounded-2xl bg-gradient-to-r from-yellow-500 to-orange-400 flex items-center justify-center text-black shadow-[0_10px_40px_rgba(251,191,36,0.35)] overflow-hidden shrink-0'
        >

          {/* Shine */}
          <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-all bg-white/20 blur-xl' />

          <Send
            size={24}
            className='relative z-10'
          />

        </motion.button>

      </div>

      {/* Footer */}
      <div className='relative z-10 flex items-center justify-between mt-4 px-1 text-xs'>

        <div className='flex items-center gap-2 text-slate-500'>

          <Sparkles
            size={14}
            className='text-yellow-400'
          />

          AI powered judiciary assistant

        </div>

        <div className='text-slate-500'>
          Press Enter to send
        </div>

      </div>

    </div>

  )
}