import { useState } from 'react'

import DashboardLayout from '../layouts/DashboardLayout'

import { motion } from 'framer-motion'

import {
  User,
  Mail,
  Phone,
  Shield,
  Camera,
  Save,
  Lock,
  Bell,
  LogOut,
  Briefcase,
  CheckCircle2,
  Activity,
  Globe,
  Sparkles,
} from 'lucide-react'

export default function ProfilePage() {

  const [profile, setProfile] = useState({
    name: 'Aarav Sharma',
    email: 'aarav@nyayaai.in',
    phone: '+91 9876543210',
    role: 'Senior Lawyer',
    location: 'New Delhi',
    notifications: true,
    twoFactor: true,
  })

  const handleChange = (e) => {

    setProfile({
      ...profile,
      [e.target.name]: e.target.value,
    })

  }

  const handleLogout = () => {

    localStorage.removeItem('token')

    window.location.href = '/login'

  }

  return (

    <DashboardLayout>

      <div className='space-y-6'>

        {/* HERO */}
        <div
          className='
          relative

          overflow-hidden

          rounded-[28px]

          border
          border-white/[0.06]

          bg-[#081120]/95

          p-5
          lg:p-6
          '
        >

          {/* GLOW */}
          <div className='absolute top-[-120px] right-[-120px] w-[260px] h-[260px] bg-yellow-500/10 rounded-full blur-3xl' />

          <div className='relative z-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6'>

            {/* LEFT */}
            <div className='flex items-center gap-5'>

              {/* AVATAR */}
              <div className='relative'>

                <div
                  className='
                  w-24
                  h-24

                  rounded-3xl

                  bg-gradient-to-br
                  from-yellow-400
                  to-orange-500

                  flex
                  items-center
                  justify-center

                  text-black
                  text-3xl
                  font-black
                  '
                >

                  A

                </div>

                <button
                  className='
                  absolute
                  -bottom-1
                  -right-1

                  w-9
                  h-9

                  rounded-xl

                  bg-black

                  border
                  border-yellow-500/20

                  flex
                  items-center
                  justify-center

                  text-yellow-400
                  '
                >

                  <Camera size={15} />

                </button>

              </div>

              {/* INFO */}
              <div>

                <div className='flex items-center gap-2'>

                  <h1 className='text-2xl font-bold text-white'>
                    {profile.name}
                  </h1>

                  <CheckCircle2
                    size={18}
                    className='text-green-400'
                  />

                </div>

                <p className='text-yellow-400 text-sm mt-1'>
                  {profile.role}
                </p>

                <div className='flex items-center gap-2 mt-3 text-slate-400 text-sm'>

                  <Globe size={14} />

                  {profile.location}

                </div>

              </div>

            </div>

            {/* RIGHT */}
            <div className='flex flex-wrap gap-3'>

              <div
                className='
                px-4
                py-3

                rounded-2xl

                border
                border-green-500/20

                bg-green-500/10
                '
              >

                <p className='text-green-400 text-xs'>
                  Account Status
                </p>

                <h3 className='text-white font-bold mt-1'>
                  Secure
                </h3>

              </div>

              <div
                className='
                px-4
                py-3

                rounded-2xl

                border
                border-yellow-500/20

                bg-yellow-500/10
                '
              >

                <p className='text-yellow-400 text-xs'>
                  AI Accuracy
                </p>

                <h3 className='text-white font-bold mt-1'>
                  97%
                </h3>

              </div>

            </div>

          </div>

        </div>

        {/* GRID */}
        <div className='grid grid-cols-1 xl:grid-cols-12 gap-6'>

          {/* LEFT */}
          <div className='xl:col-span-4 space-y-6'>

            {/* STATS */}
            <div
              className='
              rounded-[26px]

              border
              border-white/[0.06]

              bg-[#081120]/95

              p-5
              '
            >

              <div className='flex items-center gap-2 mb-5'>

                <Activity
                  size={18}
                  className='text-yellow-400'
                />

                <h2 className='text-lg font-bold text-white'>
                  Overview
                </h2>

              </div>

              <div className='grid grid-cols-2 gap-4'>

                {[
                  {
                    label: 'Cases',
                    value: '42',
                    color: 'text-yellow-400',
                  },

                  {
                    label: 'Hearings',
                    value: '18',
                    color: 'text-cyan-400',
                  },

                  {
                    label: 'Success',
                    value: '91%',
                    color: 'text-green-400',
                  },

                  {
                    label: 'FIR',
                    value: '126',
                    color: 'text-pink-400',
                  },
                ].map((item, index) => (

                  <div
                    key={index}
                    className='
                    rounded-2xl

                    border
                    border-white/[0.06]

                    bg-white/[0.03]

                    p-4
                    '
                  >

                    <p className='text-slate-500 text-xs'>
                      {item.label}
                    </p>

                    <h3
                      className={`text-2xl font-bold mt-2 ${item.color}`}
                    >
                      {item.value}
                    </h3>

                  </div>

                ))}

              </div>

            </div>

            {/* ACTIVITY */}
            <div
              className='
              rounded-[26px]

              border
              border-white/[0.06]

              bg-[#081120]/95

              p-5
              '
            >

              <div className='flex items-center gap-2 mb-5'>

                <Sparkles
                  size={18}
                  className='text-yellow-400'
                />

                <h2 className='text-lg font-bold text-white'>
                  Recent Activity
                </h2>

              </div>

              <div className='space-y-4'>

                {[
                  'Case summary generated',
                  'FIR uploaded successfully',
                  'Hearing reminder enabled',
                ].map((item, index) => (

                  <div
                    key={index}
                    className='
                    flex
                    items-center
                    gap-3

                    rounded-2xl

                    border
                    border-white/[0.05]

                    bg-white/[0.03]

                    p-3
                    '
                  >

                    <div className='w-2 h-2 rounded-full bg-green-400' />

                    <p className='text-sm text-slate-300'>
                      {item}
                    </p>

                  </div>

                ))}

              </div>

            </div>

          </div>

          {/* RIGHT */}
          <div className='xl:col-span-8'>

            <div
              className='
              rounded-[26px]

              border
              border-white/[0.06]

              bg-[#081120]/95

              p-5
              lg:p-6
              '
            >

              {/* HEADER */}
              <div className='flex items-center justify-between mb-6'>

                <div>

                  <h2 className='text-xl font-bold text-white'>
                    Profile Settings
                  </h2>

                  <p className='text-slate-500 text-sm mt-1'>
                    Manage your account
                  </p>

                </div>

                <button
                  onClick={handleLogout}
                  className='
                  flex
                  items-center
                  gap-2

                  px-4
                  py-2

                  rounded-xl

                  border
                  border-red-500/20

                  bg-red-500/10

                  text-red-400

                  text-sm
                  font-medium
                  '
                >

                  <LogOut size={16} />

                  Logout

                </button>

              </div>

              {/* FORM */}
              <div className='grid grid-cols-1 md:grid-cols-2 gap-5'>

                {[
                  {
                    label: 'Full Name',
                    name: 'name',
                    icon: User,
                    type: 'text',
                  },

                  {
                    label: 'Email',
                    name: 'email',
                    icon: Mail,
                    type: 'email',
                  },

                  {
                    label: 'Phone',
                    name: 'phone',
                    icon: Phone,
                    type: 'text',
                  },

                  {
                    label: 'Role',
                    name: 'role',
                    icon: Briefcase,
                    type: 'text',
                  },
                ].map((field, index) => {

                  const Icon = field.icon

                  return (

                    <div key={index}>

                      <label className='text-sm text-slate-400 mb-2 block'>
                        {field.label}
                      </label>

                      <div className='relative'>

                        <Icon
                          size={16}
                          className='absolute left-4 top-1/2 -translate-y-1/2 text-slate-500'
                        />

                        <input
                          type={field.type}
                          name={field.name}
                          value={profile[field.name]}
                          onChange={handleChange}
                          className='
                          w-full
                          h-12

                          rounded-2xl

                          bg-white/[0.03]

                          border
                          border-white/[0.06]

                          pl-11
                          pr-4

                          text-sm
                          text-white

                          outline-none

                          focus:border-yellow-500/40
                          '
                        />

                      </div>

                    </div>

                  )

                })}

              </div>

              {/* SECURITY */}
              <div className='grid grid-cols-1 md:grid-cols-2 gap-5 mt-7'>

                {/* NOTIFICATIONS */}
                <div
                  className='
                  rounded-2xl

                  border
                  border-white/[0.06]

                  bg-white/[0.03]

                  p-4
                  '
                >

                  <div className='flex items-center justify-between'>

                    <div className='flex items-center gap-3'>

                      <div className='w-11 h-11 rounded-xl bg-yellow-500/10 flex items-center justify-center'>

                        <Bell
                          size={18}
                          className='text-yellow-400'
                        />

                      </div>

                      <div>

                        <h3 className='text-white font-medium text-sm'>
                          Notifications
                        </h3>

                        <p className='text-slate-500 text-xs mt-1'>
                          Hearing alerts
                        </p>

                      </div>

                    </div>

                    <button
                      onClick={() =>
                        setProfile({
                          ...profile,
                          notifications:
                            !profile.notifications,
                        })
                      }
                      className={`w-12 h-6 rounded-full transition-all ${
                        profile.notifications
                          ? 'bg-yellow-500'
                          : 'bg-slate-600'
                      }`}
                    >

                      <div
                        className={`w-4 h-4 bg-white rounded-full mt-1 transition-all ${
                          profile.notifications
                            ? 'ml-7'
                            : 'ml-1'
                        }`}
                      />

                    </button>

                  </div>

                </div>

                {/* 2FA */}
                <div
                  className='
                  rounded-2xl

                  border
                  border-white/[0.06]

                  bg-white/[0.03]

                  p-4
                  '
                >

                  <div className='flex items-center justify-between'>

                    <div className='flex items-center gap-3'>

                      <div className='w-11 h-11 rounded-xl bg-green-500/10 flex items-center justify-center'>

                        <Lock
                          size={18}
                          className='text-green-400'
                        />

                      </div>

                      <div>

                        <h3 className='text-white font-medium text-sm'>
                          Two Factor
                        </h3>

                        <p className='text-slate-500 text-xs mt-1'>
                          Extra security
                        </p>

                      </div>

                    </div>

                    <button
                      onClick={() =>
                        setProfile({
                          ...profile,
                          twoFactor:
                            !profile.twoFactor,
                        })
                      }
                      className={`w-12 h-6 rounded-full transition-all ${
                        profile.twoFactor
                          ? 'bg-green-500'
                          : 'bg-slate-600'
                      }`}
                    >

                      <div
                        className={`w-4 h-4 bg-white rounded-full mt-1 transition-all ${
                          profile.twoFactor
                            ? 'ml-7'
                            : 'ml-1'
                        }`}
                      />

                    </button>

                  </div>

                </div>

              </div>

              {/* ACTIONS */}
              <div className='flex flex-wrap gap-4 mt-8'>

                <motion.button

                  whileHover={{
                    scale: 1.02,
                  }}

                  whileTap={{
                    scale: 0.96,
                  }}

                  className='
                  flex
                  items-center
                  gap-2

                  px-5
                  py-3

                  rounded-2xl

                  bg-gradient-to-r
                  from-yellow-500
                  to-orange-400

                  text-black

                  text-sm
                  font-semibold
                  '
                >

                  <Save size={16} />

                  Save Changes

                </motion.button>

                <button
                  className='
                  px-5
                  py-3

                  rounded-2xl

                  border
                  border-white/[0.06]

                  bg-white/[0.03]

                  text-sm
                  text-white
                  '
                >

                  Cancel

                </button>

              </div>

            </div>

          </div>

        </div>

      </div>

    </DashboardLayout>

  )

}