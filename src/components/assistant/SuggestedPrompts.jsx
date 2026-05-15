import {
  FileText,
  Scale,
  ShieldCheck,
  Sparkles,
  Gavel,
  BookOpen,
  ChevronRight,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function SuggestedPrompts({
  setInput,
}) {

  const prompts = [
    {
      title: 'Generate FIR Draft',
      description:
        'Create AI generated FIR documents instantly.',
      icon: <FileText size={22} />,
    },
    {
      title: 'Summarize Case',
      description:
        'Get simplified judiciary case summaries.',
      icon: <Scale size={22} />,
    },
    {
      title: 'Explain IPC Section 420',
      description:
        'Detailed explanation of IPC laws and acts.',
      icon: <ShieldCheck size={22} />,
    },
    {
      title: 'Draft Legal Notice',
      description:
        'Generate professional legal notices.',
      icon: <Gavel size={22} />,
    },
    {
      title: 'Consumer Court Help',
      description:
        'AI guidance for consumer disputes.',
      icon: <BookOpen size={22} />,
    },
  ]

  return (

    <div className='relative overflow-hidden rounded-[30px] border border-white/10 bg-white/5 backdrop-blur-2xl shadow-[0_10px_60px_rgba(0,0,0,0.35)] p-6'>

      {/* Glow */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>

        <div className='absolute top-[-100px] right-[-80px] w-[250px] h-[250px] bg-yellow-500/10 rounded-full blur-3xl' />

      </div>

      {/* Header */}
      <div className='relative z-10 flex items-center justify-between mb-6'>

        <div>

          <h2 className='text-3xl font-bold text-white flex items-center gap-2'>

            Suggested Prompts

            <Sparkles
              size={18}
              className='text-yellow-400'
            />

          </h2>

          <p className='text-slate-400 mt-1'>
            AI powered judiciary quick actions
          </p>

        </div>

        <div className='w-12 h-12 rounded-2xl bg-gradient-to-r from-yellow-500 to-orange-400 flex items-center justify-center text-black shadow-lg'>

          <Sparkles size={22} />

        </div>

      </div>

      {/* Prompt Grid */}
      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4'>

        {prompts.map((prompt, index) => (

          <motion.button
            key={index}
            whileHover={{
              y: -5,
              scale: 1.02,
            }}
            whileTap={{
              scale: 0.98,
            }}
            onClick={() =>
              setInput &&
              setInput(prompt.title)
            }
            className='group relative overflow-hidden rounded-3xl border border-white/10 bg-black/20 hover:border-yellow-500/30 hover:bg-gradient-to-r hover:from-yellow-500/10 hover:to-orange-500/10 transition-all duration-300 p-5 text-left'
          >

            {/* Hover Glow */}
            <div className='absolute inset-0 opacity-0 group-hover:opacity-100 transition-all duration-500 bg-gradient-to-r from-yellow-500/5 to-orange-500/5' />

            <div className='relative z-10'>

              {/* Icon */}
              <div className='w-14 h-14 rounded-2xl bg-gradient-to-r from-yellow-500 to-orange-400 flex items-center justify-center text-black shadow-xl mb-5'>

                {prompt.icon}

              </div>

              {/* Title */}
              <h3 className='text-white text-lg font-bold group-hover:text-yellow-400 transition-all'>

                {prompt.title}

              </h3>

              {/* Description */}
              <p className='text-slate-400 text-sm leading-relaxed mt-3'>

                {prompt.description}

              </p>

              {/* Footer */}
              <div className='flex items-center justify-between mt-5'>

                <span className='text-xs text-slate-500'>
                  Quick AI Action
                </span>

                <ChevronRight
                  size={18}
                  className='text-slate-500 group-hover:text-yellow-400 transition-all'
                />

              </div>

            </div>

          </motion.button>

        ))}

      </div>

    </div>

  )
}