import Navbar from '../components/common/Navbar'
import Sidebar from '../components/common/Sidebar'
import MobileNav from '../components/common/MobileNav'
import Footer from '../components/common/Footer'
import CourtBackground from '../components/common/CourtBackground'

import { motion } from 'framer-motion'

export default function DashboardLayout({
  children,
}) {

  return (

    <div
      className='
      relative

      min-h-screen

      overflow-hidden

      bg-[#030712]

      text-white

      flex
      '
    >

      {/* BACKGROUND */}
      <CourtBackground />

      {/* GRID OVERLAY */}
      <div
        className='
        absolute
        inset-0

        opacity-[0.03]

        bg-[linear-gradient(rgba(255,255,255,0.15)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.15)_1px,transparent_1px)]

        bg-[size:45px_45px]

        pointer-events-none
        '
      />

      {/* LEFT SIDEBAR */}
      <div
        className='
        relative
        z-20

        hidden
        md:flex
        '
      >

        <Sidebar />

      </div>

      {/* MAIN AREA */}
      <div
        className='
        relative
        z-10

        flex-1

        flex
        flex-col

        min-h-screen
        '
      >

        {/* TOP NAVBAR */}
        <div
          className='
          sticky
          top-0

          z-30

          backdrop-blur-2xl
          '
        >

          <Navbar />

        </div>

        {/* PAGE CONTENT */}
        <motion.main
          initial={{
            opacity: 0,
            y: 20,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.4,
          }}
          className='
          relative

          flex-1

          w-full

          px-4
          md:px-6
          xl:px-8

          pt-6
          md:pt-8

          pb-28
          md:pb-10
          '
        >

          {/* INNER WRAPPER */}
          <div
            className='
            relative

            w-full
            max-w-[1700px]

            mx-auto

            space-y-8
            '
          >

            {children}

          </div>

        </motion.main>

        {/* FOOTER */}
        <div className='relative z-20'>

          <Footer />

        </div>

      </div>

      {/* MOBILE NAVIGATION */}
      <div className='md:hidden'>

        <MobileNav />

      </div>

      {/* LEFT GLOW */}
      <div
        className='
        absolute
        top-1/2
        left-[-180px]

        -translate-y-1/2

        w-[420px]
        h-[420px]

        bg-yellow-500/10

        blur-3xl
        rounded-full

        pointer-events-none
        '
      />

      {/* RIGHT GLOW */}
      <div
        className='
        absolute
        top-1/2
        right-[-180px]

        -translate-y-1/2

        w-[420px]
        h-[420px]

        bg-orange-500/10

        blur-3xl
        rounded-full

        pointer-events-none
        '
      />

      {/* TOP GRADIENT */}
      <div
        className='
        absolute
        top-0
        left-0
        right-0

        h-[220px]

        bg-gradient-to-b
        from-yellow-500/[0.03]
        to-transparent

        pointer-events-none
        '
      />

    </div>
  )
}