import { useState, useRef, useEffect } from 'react'

import {
  Send,
  Bot,
  User,
  Sparkles,
  Scale,
  Mic,
  Paperclip,
  Clock3,
} from 'lucide-react'

import {
  motion,
  AnimatePresence,
} from 'framer-motion'

export default function ChatBox() {

  const [messages, setMessages] = useState([
    {
      text:
        'Welcome to Nyaya AI. Ask legal or judiciary related questions.',
      sender: 'ai',
      time: '09:41 AM',
    },
  ])

  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)

  const messagesEndRef = useRef(null)

  useEffect(() => {

    messagesEndRef.current?.scrollIntoView({
      behavior: 'smooth',
    })

  }, [messages])

  const getCurrentTime = () => {

    return new Date().toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    })

  }

  const sendMessage = () => {

    if (!input.trim()) return

    const userMessage = {
      text: input,
      sender: 'user',
      time: getCurrentTime(),
    }

    setMessages((prev) => [
      ...prev,
      userMessage,
    ])

    setInput('')
    setTyping(true)

    setTimeout(() => {

      const aiResponse = {
        text:
          'Nyaya AI analyzed your legal query and generated smart legal guidance.',
        sender: 'ai',
        time: getCurrentTime(),
      }

      setMessages((prev) => [
        ...prev,
        aiResponse,
      ])

      setTyping(false)

    }, 1200)

  }

  const handleKeyPress = (e) => {

    if (e.key === 'Enter') {
      sendMessage()
    }

  }

  return (

    <div
      className='
      relative

      h-full

      rounded-[26px]

      overflow-hidden

      border
      border-white/[0.06]

      bg-[#07101D]/95

      backdrop-blur-3xl

      shadow-[0_10px_40px_rgba(0,0,0,0.35)]

      flex
      flex-col
      '
    >

      {/* BACKGROUND */}
      <div className='absolute inset-0 overflow-hidden pointer-events-none'>

        <div className='absolute top-[-120px] right-[-100px] w-[220px] h-[220px] bg-yellow-500/10 rounded-full blur-3xl' />

        <div className='absolute bottom-[-120px] left-[-100px] w-[220px] h-[220px] bg-orange-500/10 rounded-full blur-3xl' />

      </div>

      {/* HEADER */}
      <div
        className='
        relative
        z-10

        h-[72px]

        flex
        items-center
        justify-between

        px-5

        border-b
        border-white/[0.06]

        bg-black/10
        '
      >

        {/* LEFT */}
        <div className='flex items-center gap-3'>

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

            <Scale size={20} />

          </div>

          <div>

            <h2
              className='
              text-[20px]
              font-bold

              text-white

              flex
              items-center
              gap-2
              '
            >

              Nyaya AI

              <Sparkles
                size={15}
                className='text-yellow-400'
              />

            </h2>

            <p className='text-slate-500 text-xs mt-1'>
              Judiciary Assistant
            </p>

          </div>

        </div>

        {/* STATUS */}
        <div
          className='
          hidden
          md:flex

          items-center
          gap-2

          px-3
          py-2

          rounded-full

          bg-green-500/10

          border
          border-green-500/20

          text-green-400

          text-xs
          font-semibold
          '
        >

          <div className='w-2 h-2 rounded-full bg-green-400 animate-pulse' />

          Active

        </div>

      </div>

      {/* BODY */}
      <div
        className='
        relative
        z-10

        flex-1

        overflow-y-auto

        px-5
        py-5

        space-y-4
        '
      >

        <AnimatePresence>

          {messages.map((msg, index) => (

            <motion.div
              key={index}

              initial={{
                opacity: 0,
                y: 10,
              }}

              animate={{
                opacity: 1,
                y: 0,
              }}

              className={`flex ${
                msg.sender === 'user'
                  ? 'justify-end'
                  : 'justify-start'
              }`}
            >

              <div
                className={`flex gap-3 max-w-[78%] ${
                  msg.sender === 'user'
                    ? 'flex-row-reverse'
                    : ''
                }`}
              >

                {/* ICON */}
                <div
                  className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-400 text-black'
                      : 'bg-white/[0.04] border border-white/[0.06] text-white'
                  }`}
                >

                  {msg.sender === 'user'
                    ? <User size={16} />
                    : <Bot size={16} />
                  }

                </div>

                {/* MESSAGE */}
                <div
                  className={`rounded-[22px] px-4 py-3 ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-400 text-black rounded-br-md'
                      : 'bg-white/[0.04] border border-white/[0.06] text-white rounded-bl-md'
                  }`}
                >

                  <p className='text-[14px] leading-6'>

                    {msg.text}

                  </p>

                  <div
                    className={`flex items-center gap-1 mt-2 text-[10px] ${
                      msg.sender === 'user'
                        ? 'text-black/70'
                        : 'text-slate-500'
                    }`}
                  >

                    <Clock3 size={10} />

                    {msg.time}

                  </div>

                </div>

              </div>

            </motion.div>

          ))}

        </AnimatePresence>

        {/* TYPING */}
        {typing && (

          <div className='flex gap-3'>

            <div className='w-9 h-9 rounded-2xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center text-white'>

              <Bot size={16} />

            </div>

            <div className='bg-white/[0.04] border border-white/[0.06] rounded-[20px] px-4 py-3 flex items-center gap-2'>

              <div className='w-2 h-2 rounded-full bg-yellow-500 animate-bounce' />

              <div className='w-2 h-2 rounded-full bg-yellow-500 animate-bounce delay-100' />

              <div className='w-2 h-2 rounded-full bg-yellow-500 animate-bounce delay-200' />

            </div>

          </div>

        )}

        <div ref={messagesEndRef} />

      </div>

      {/* QUICK ACTIONS */}
      <div
        className='
        relative
        z-10

        px-5
        pb-3

        flex
        flex-wrap

        gap-2
        '
      >

        {[
          'IPC',
          'FIR',
          'Bail',
          'Cyber',
          'Court',
        ].map((item) => (

          <button
            key={item}

            className='
            px-3
            py-1.5

            rounded-full

            bg-white/[0.03]

            border
            border-white/[0.06]

            text-slate-400

            hover:border-yellow-500/20
            hover:text-yellow-400

            transition-all

            text-[11px]
            '
          >

            {item}

          </button>

        ))}

      </div>

      {/* INPUT */}
      <div
        className='
        relative
        z-10

        border-t
        border-white/[0.06]

        bg-black/10

        p-4
        '
      >

        <div className='flex items-center gap-3'>

          {/* ATTACH */}
          <button
            className='
            w-11
            h-11

            rounded-2xl

            bg-white/[0.04]

            border
            border-white/[0.06]

            flex
            items-center
            justify-center

            text-slate-400

            hover:text-yellow-400

            transition-all
            '
          >

            <Paperclip size={16} />

          </button>

          {/* INPUT */}
          <div className='relative flex-1'>

            <input
              value={input}

              onChange={(e) =>
                setInput(e.target.value)
              }

              onKeyDown={handleKeyPress}

              placeholder='Ask legal queries...'

              className='
              w-full
              h-11

              rounded-2xl

              bg-white/[0.04]

              border
              border-white/[0.06]

              px-4
              pr-12

              text-sm
              text-white

              placeholder:text-slate-500

              outline-none

              focus:border-yellow-500/30
              '
            />

            <button
              className='
              absolute
              right-4
              top-1/2
              -translate-y-1/2

              text-slate-400

              hover:text-yellow-400
              '
            >

              <Mic size={16} />

            </button>

          </div>

          {/* SEND */}
          <motion.button

            whileHover={{
              scale: 1.03,
            }}

            whileTap={{
              scale: 0.95,
            }}

            onClick={sendMessage}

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

            <Send size={16} />

          </motion.button>

        </div>

      </div>

    </div>

  )

}