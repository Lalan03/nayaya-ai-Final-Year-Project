import {
  Scale,
  Mail,
  Phone,
  MapPin,
  ShieldCheck,
} from 'lucide-react'

import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaLinkedinIn,
} from 'react-icons/fa'

import { motion } from 'framer-motion'

import { Link } from 'react-router-dom'

export default function Footer() {

  const quickLinks = [
    {
      name: 'Dashboard',
      path: '/dashboard',
    },

    {
      name: 'AI Assistant',
      path: '/assistant',
    },

    {
      name: 'Lawyer Hub',
      path: '/lawyer',
    },

    {
      name: 'AI Judge',
      path: '/judge',
    },

    {
      name: 'FIR Center',
      path: '/fir',
    },
  ]

  const legalLinks = [
    'Privacy',
    'Terms',
    'Security',
    'Cookies',
  ]

  return (

    <footer
      className='
      relative

      overflow-hidden

      border-t
      border-white/[0.06]

      bg-[#020817]/95
      backdrop-blur-3xl
      '
    >

      {/* BACKGROUND */}
      <div className='absolute inset-0 pointer-events-none overflow-hidden'>

        <div
          className='
          absolute
          top-[-120px]
          left-[-120px]

          w-[240px]
          h-[240px]

          rounded-full

          bg-yellow-500/10

          blur-3xl
          '
        />

        <div
          className='
          absolute
          bottom-[-120px]
          right-[-120px]

          w-[240px]
          h-[240px]

          rounded-full

          bg-orange-500/10

          blur-3xl
          '
        />

      </div>

      {/* GRID */}
      <div
        className='
        absolute
        inset-0

        opacity-[0.02]

        bg-[linear-gradient(rgba(255,255,255,0.12)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.12)_1px,transparent_1px)]

        bg-[size:40px_40px]
        '
      />

      {/* MAIN */}
      <div
        className='
        relative
        z-10

        max-w-7xl
        mx-auto

        px-5
        lg:px-7

        py-10
        '
      >

        {/* TOP */}
        <div
          className='
          grid
          grid-cols-1
          sm:grid-cols-2
          xl:grid-cols-4

          gap-10
          '
        >

          {/* BRAND */}
          <div className='space-y-5'>

            <Link
              to='/'
              className='flex items-center gap-3'
            >

              {/* ICON */}
              <motion.div

                whileHover={{
                  rotate: 5,
                }}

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
                '
              >

                <Scale size={22} />

              </motion.div>

              {/* TEXT */}
              <div>

                <h2
                  className='
                  text-[28px]
                  font-black

                  leading-none

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  bg-clip-text
                  text-transparent
                  '
                >
                  Nyaya AI
                </h2>

                <p className='text-slate-500 text-xs mt-1'>
                  Smart Judiciary Platform
                </p>

              </div>

            </Link>

            <p
              className='
              text-slate-400

              text-sm

              leading-7

              max-w-[300px]
              '
            >

              AI judiciary ecosystem for legal
              workflows, digital courts, and secure
              courtroom systems.

            </p>

            {/* STATUS */}
            <div
              className='
              inline-flex
              items-center
              gap-2

              px-4
              py-2

              rounded-full

              border
              border-green-500/20

              bg-green-500/10

              text-green-400

              text-xs
              font-semibold
              '
            >

              <ShieldCheck size={14} />

              Secure Access

            </div>

          </div>

          {/* LINKS */}
          <div>

            <h3 className='text-white font-bold text-lg mb-5'>
              Quick Links
            </h3>

            <div className='space-y-3'>

              {quickLinks.map((item, index) => (

                <Link
                  key={index}
                  to={item.path}
                  className='block'
                >

                  <motion.div

                    whileHover={{
                      x: 3,
                    }}

                    className='
                    text-slate-400

                    text-sm

                    hover:text-[#C89B3C]

                    transition-all
                    '
                  >

                    {item.name}

                  </motion.div>

                </Link>

              ))}

            </div>

          </div>

          {/* CONTACT */}
          <div>

            <h3 className='text-white font-bold text-lg mb-5'>
              Contact
            </h3>

            <div className='space-y-4'>

              {[
                {
                  icon: Mail,
                  label: 'Email',
                  value: 'support@nyayaai.in',
                },

                {
                  icon: Phone,
                  label: 'Helpline',
                  value: '+91 9876543210',
                },

                {
                  icon: MapPin,
                  label: 'Location',
                  value: 'New Delhi, India',
                },
              ].map((item, index) => {

                const Icon = item.icon

                return (

                  <div
                    key={index}
                    className='flex items-start gap-3'
                  >

                    {/* ICON */}
                    <div
                      className='
                      w-10
                      h-10

                      rounded-xl

                      bg-white/[0.03]

                      border
                      border-white/[0.06]

                      flex
                      items-center
                      justify-center

                      text-[#C89B3C]

                      shrink-0
                      '
                    >

                      <Icon size={16} />

                    </div>

                    {/* TEXT */}
                    <div>

                      <p className='text-slate-500 text-xs'>
                        {item.label}
                      </p>

                      <p className='text-white text-sm mt-1'>
                        {item.value}
                      </p>

                    </div>

                  </div>

                )

              })}

            </div>

          </div>

          {/* SOCIAL */}
          <div>

            <h3 className='text-white font-bold text-lg mb-5'>
              Stay Connected
            </h3>

            <p
              className='
              text-slate-400

              text-sm

              leading-7
              '
            >

              Follow judiciary technology updates and
              legal innovations.

            </p>

            {/* SOCIAL ICONS */}
            <div className='flex flex-wrap gap-3 mt-5'>

              {[
                <FaFacebookF />,
                <FaTwitter />,
                <FaInstagram />,
                <FaLinkedinIn />,
              ].map((icon, index) => (

                <motion.button
                  key={index}

                  whileHover={{
                    y: -2,
                  }}

                  className='
                  w-11
                  h-11

                  rounded-xl

                  bg-white/[0.03]

                  border
                  border-white/[0.06]

                  flex
                  items-center
                  justify-center

                  text-slate-400

                  hover:text-[#C89B3C]
                  hover:border-[#C89B3C]/30

                  transition-all
                  '
                >

                  {icon}

                </motion.button>

              ))}

            </div>

            {/* NEWSLETTER */}
            <div className='mt-6 w-full'>

              <div className='flex flex-col sm:flex-row gap-3 w-full'>

                {/* INPUT */}
                <input
                  type='email'
                  placeholder='Enter email'
                  className='
                  flex-1

                  min-w-0

                  h-11

                  rounded-xl

                  bg-black/20

                  border
                  border-white/[0.08]

                  px-4

                  text-sm
                  text-white

                  placeholder:text-slate-500

                  outline-none

                  focus:border-[#C89B3C]

                  transition-all
                  '
                />

                {/* BUTTON */}
                <button
                  className='
                  h-11

                  px-5

                  rounded-xl

                  bg-gradient-to-r
                  from-[#C89B3C]
                  to-[#FF9933]

                  text-black

                  text-sm
                  font-semibold

                  whitespace-nowrap

                  transition-all
                  '
                >

                  Join

                </button>

              </div>

            </div>

          </div>

        </div>

        {/* BOTTOM */}
        <div
          className='
          mt-10
          pt-5

          border-t
          border-white/[0.06]

          flex
          flex-col
          md:flex-row

          items-center
          justify-between

          gap-4
          '
        >

          {/* COPYRIGHT */}
          <p
            className='
            text-slate-500

            text-xs
            sm:text-sm

            text-center
            md:text-left
            '
          >

            © 2026 Nyaya AI • Smart Judiciary Platform

          </p>

          {/* LEGAL */}
          <div className='flex items-center flex-wrap justify-center gap-4'>

            {legalLinks.map((item, index) => (

              <button
                key={index}
                className='
                text-xs
                sm:text-sm

                text-slate-500

                hover:text-[#C89B3C]

                transition-all
                '
              >

                {item}

              </button>

            ))}

          </div>

        </div>

      </div>

    </footer>

  )

}