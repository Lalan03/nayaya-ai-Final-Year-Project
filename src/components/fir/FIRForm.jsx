import { useState } from 'react'

import {
  FileText,
  User,
  CalendarDays,
  MapPin,
  ShieldCheck,
  Save,
  Sparkles,
  Phone,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function FIRForm() {

  const [formData, setFormData] =
    useState({
      complainant: '',
      incidentDate: '',
      location: '',
      description: '',
      phone: '',
      category: '',
    })

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })

  }

  const handleSubmit = (e) => {

    e.preventDefault()

    console.log(formData)

    alert('FIR Generated')

  }

  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 10,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      className='
      relative

      overflow-hidden

      rounded-[24px]

      border
      border-white/[0.06]

      bg-[#081120]/95

      backdrop-blur-2xl

      max-w-5xl
      mx-auto

      p-5
      lg:p-6
      '
    >

      {/* GLOW */}
      <div className='absolute top-[-90px] right-[-60px] w-[180px] h-[180px] bg-yellow-500/10 blur-3xl rounded-full pointer-events-none' />

      <div className='relative z-10'>

        {/* HEADER */}
        <div className='flex flex-col lg:flex-row items-start lg:items-center justify-between gap-5 mb-6'>

          {/* LEFT */}
          <div className='flex items-center gap-4'>

            {/* ICON */}
            <div
              className='
              w-12
              h-12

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

              <FileText size={20} />

            </div>

            {/* TEXT */}
            <div>

              <h1
                className='
                text-[24px]
                font-bold

                text-white

                flex
                items-center
                gap-2
                '
              >

                FIR Registration

                <Sparkles
                  size={14}
                  className='text-yellow-400'
                />

              </h1>

              <p className='text-slate-500 text-xs mt-1'>
                Digital judiciary FIR filing
              </p>

            </div>

          </div>

          {/* STATUS */}
          <div
            className='
            flex
            items-center
            gap-2

            px-4
            py-2

            rounded-xl

            border
            border-green-500/20

            bg-green-500/10

            text-green-400

            text-xs
            font-semibold
            '
          >

            <ShieldCheck size={14} />

            Secure Filing

          </div>

        </div>

        {/* FORM */}
        <form
          onSubmit={handleSubmit}
          className='space-y-4'
        >

          {/* GRID */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>

            {/* NAME */}
            <div>

              <label className='flex items-center gap-2 text-slate-400 text-xs mb-2'>

                <User size={13} />

                Complainant

              </label>

              <input
                type='text'
                name='complainant'
                value={formData.complainant}
                onChange={handleChange}
                placeholder='Enter full name'
                required
                className='
                w-full
                h-11

                rounded-xl

                bg-white/[0.03]

                border
                border-white/[0.06]

                px-4

                text-sm
                text-white

                placeholder:text-slate-500

                outline-none

                focus:border-yellow-500/20

                transition-all
                '
              />

            </div>

            {/* PHONE */}
            <div>

              <label className='flex items-center gap-2 text-slate-400 text-xs mb-2'>

                <Phone size={13} />

                Mobile Number

              </label>

              <input
                type='tel'
                name='phone'
                value={formData.phone}
                onChange={handleChange}
                placeholder='Enter mobile number'
                required
                className='
                w-full
                h-11

                rounded-xl

                bg-white/[0.03]

                border
                border-white/[0.06]

                px-4

                text-sm
                text-white

                placeholder:text-slate-500

                outline-none

                focus:border-yellow-500/20

                transition-all
                '
              />

            </div>

            {/* DATE */}
            <div>

              <label className='flex items-center gap-2 text-slate-400 text-xs mb-2'>

                <CalendarDays size={13} />

                Incident Date

              </label>

              <input
                type='date'
                name='incidentDate'
                value={formData.incidentDate}
                onChange={handleChange}
                required
                className='
                w-full
                h-11

                rounded-xl

                bg-white/[0.03]

                border
                border-white/[0.06]

                px-4

                text-sm
                text-white

                outline-none

                focus:border-yellow-500/20

                transition-all
                '
              />

            </div>

            {/* CATEGORY */}
            <div>

              <label className='flex items-center gap-2 text-slate-400 text-xs mb-2'>

                <ShieldCheck size={13} />

                Category

              </label>

              <select
                name='category'
                value={formData.category}
                onChange={handleChange}
                required
                className='
                w-full
                h-11

                rounded-xl

                bg-white/[0.03]

                border
                border-white/[0.06]

                px-4

                text-sm
                text-white

                outline-none

                focus:border-yellow-500/20

                transition-all
                '
              >

                <option value=''>
                  Select category
                </option>

                <option>
                  Cyber Crime
                </option>

                <option>
                  Property Dispute
                </option>

                <option>
                  Financial Fraud
                </option>

                <option>
                  Domestic Violence
                </option>

              </select>

            </div>

          </div>

          {/* LOCATION */}
          <div>

            <label className='flex items-center gap-2 text-slate-400 text-xs mb-2'>

              <MapPin size={13} />

              Incident Location

            </label>

            <input
              type='text'
              name='location'
              value={formData.location}
              onChange={handleChange}
              placeholder='Enter location'
              required
              className='
              w-full
              h-11

              rounded-xl

              bg-white/[0.03]

              border
              border-white/[0.06]

              px-4

              text-sm
              text-white

              placeholder:text-slate-500

              outline-none

              focus:border-yellow-500/20

              transition-all
              '
            />

          </div>

          {/* DESCRIPTION */}
          <div>

            <label className='flex items-center gap-2 text-slate-400 text-xs mb-2'>

              <FileText size={13} />

              Description

            </label>

            <textarea
              name='description'
              value={formData.description}
              onChange={handleChange}
              placeholder='Describe incident...'
              required
              className='
              w-full

              min-h-[120px]

              rounded-[18px]

              bg-white/[0.03]

              border
              border-white/[0.06]

              p-4

              text-sm
              text-white

              placeholder:text-slate-500

              outline-none
              resize-none

              focus:border-yellow-500/20

              transition-all

              leading-7
              '
            />

          </div>

          {/* BUTTONS */}
          <div className='flex flex-col sm:flex-row gap-3 pt-2'>

            {/* SUBMIT */}
            <motion.button

              whileHover={{
                scale: 1.01,
              }}

              whileTap={{
                scale: 0.96,
              }}

              type='submit'

              className='
              flex-1

              h-11

              rounded-xl

              bg-gradient-to-r
              from-yellow-500
              to-orange-400

              text-black

              text-sm
              font-semibold
              '
            >

              Generate FIR

            </motion.button>

            {/* SAVE */}
            <motion.button

              whileHover={{
                scale: 1.01,
              }}

              whileTap={{
                scale: 0.96,
              }}

              type='button'

              className='
              flex-1

              h-11

              rounded-xl

              border
              border-white/[0.06]

              bg-white/[0.03]

              text-white

              text-sm
              font-medium

              flex
              items-center
              justify-center
              gap-2

              hover:border-yellow-500/20

              transition-all
              '
            >

              <Save size={14} />

              Save Draft

            </motion.button>

          </div>

        </form>

      </div>

    </motion.div>

  )

}