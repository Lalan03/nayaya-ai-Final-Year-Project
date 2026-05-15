import {
  Upload,
  FileText,
  Trash2,
  Image,
  Video,
  Mic,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
  Eye,
  Download,
  HardDrive,
} from 'lucide-react'

import { motion } from 'framer-motion'

export default function EvidencePanel() {

  const files = [
    {
      name: 'Contract_Agreement.pdf',
      size: '2.4 MB',
      uploaded: '2 mins ago',
      type: 'pdf',
    },

    {
      name: 'CCTV_Footage.mp4',
      size: '14.8 MB',
      uploaded: '10 mins ago',
      type: 'video',
    },

    {
      name: 'Witness_Audio.mp3',
      size: '4.1 MB',
      uploaded: '25 mins ago',
      type: 'audio',
    },
  ]

  const getFileIcon = (type) => {

    switch (type) {

      case 'video':
        return <Video size={18} />

      case 'audio':
        return <Mic size={18} />

      case 'image':
        return <Image size={18} />

      default:
        return <FileText size={18} />

    }

  }

  return (

    <motion.div

      initial={{
        opacity: 0,
        y: 15,
      }}

      animate={{
        opacity: 1,
        y: 0,
      }}

      className='
      relative

      overflow-hidden

      rounded-[26px]

      border
      border-white/[0.06]

      bg-[#081120]/95

      backdrop-blur-3xl

      p-5
      '
    >

      {/* GLOW */}
      <div className='absolute top-[-100px] right-[-80px] w-[220px] h-[220px] bg-yellow-500/10 blur-3xl rounded-full pointer-events-none' />

      {/* CONTENT */}
      <div className='relative z-10'>

        {/* HEADER */}
        <div className='flex items-start justify-between gap-4'>

          {/* LEFT */}
          <div className='flex items-center gap-4'>

            {/* ICON */}
            <div
              className='
              w-14
              h-14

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

              <ShieldCheck size={24} />

            </div>

            {/* TEXT */}
            <div>

              <h2
                className='
                text-[24px]
                font-bold

                text-white

                flex
                items-center
                gap-2
                '
              >

                Evidence Panel

                <Sparkles
                  size={15}
                  className='text-yellow-400'
                />

              </h2>

              <p className='text-slate-400 text-sm mt-1'>
                Secure evidence management
              </p>

            </div>

          </div>

          {/* BUTTON */}
          <motion.button

            whileHover={{
              scale: 1.01,
            }}

            whileTap={{
              scale: 0.96,
            }}

            className='
            h-11

            px-4

            rounded-2xl

            bg-gradient-to-r
            from-yellow-500
            to-orange-400

            text-black

            text-sm
            font-semibold

            flex
            items-center
            gap-2
            '
          >

            <Upload size={16} />

            Upload

          </motion.button>

        </div>

        {/* STATUS */}
  

        {/* UPLOAD BOX */}
        <motion.div

          whileHover={{
            y: -2,
          }}

          className='mt-5'
        >

          <div
            className='
            relative

            overflow-hidden

            rounded-[24px]

            border
            border-dashed
            border-yellow-500/20

            bg-gradient-to-r
            from-yellow-500/5
            to-orange-500/5

            p-6

            text-center
            '
          >

            {/* ICON */}
            <div
              className='
              w-16
              h-16

              mx-auto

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

              <Upload size={28} />

            </div>

            {/* TEXT */}
            <h3 className='text-[20px] font-bold text-white mt-5'>
              Upload Files
            </h3>

            <p className='text-slate-400 text-sm leading-6 mt-2 max-w-lg mx-auto'>
              Upload PDFs, images, audio, and CCTV evidence files.
            </p>

            {/* TYPES */}
            <div className='flex flex-wrap justify-center gap-3 mt-5'>

              {[
                {
                  label: 'PDF',
                  icon: FileText,
                },

                {
                  label: 'Images',
                  icon: Image,
                },

                {
                  label: 'Video',
                  icon: Video,
                },

                {
                  label: 'Audio',
                  icon: Mic,
                },

              ].map((item, index) => {

                const Icon = item.icon

                return (

                  <div
                    key={index}

                    className='
                    flex
                    items-center
                    gap-2

                    px-3
                    py-2

                    rounded-xl

                    border
                    border-white/[0.06]

                    bg-white/[0.03]

                    text-slate-300

                    text-xs
                    '
                  >

                    <Icon
                      size={14}
                      className='text-yellow-400'
                    />

                    {item.label}

                  </div>

                )

              })}

            </div>

          </div>

        </motion.div>

        {/* FILE LIST */}
        <div className='mt-5 space-y-4'>

          {files.map((file, index) => (

            <motion.div
              key={index}

              whileHover={{
                y: -2,
              }}

              className='
              relative

              overflow-hidden

              rounded-[22px]

              border
              border-white/[0.06]

              bg-white/[0.03]

              p-4
              '
            >

              <div
                className='
                flex
                flex-col
                lg:flex-row

                items-start
                lg:items-center

                justify-between

                gap-4
                '
              >

                {/* LEFT */}
                <div className='flex items-center gap-4'>

                  {/* ICON */}
                  <div
                    className='
                    w-12
                    h-12

                    rounded-2xl

                    bg-yellow-500/10

                    border
                    border-yellow-500/20

                    flex
                    items-center
                    justify-center

                    text-yellow-400
                    '
                  >

                    {getFileIcon(file.type)}

                  </div>

                  {/* INFO */}
                  <div>

                    <h4 className='text-white font-semibold text-sm'>
                      {file.name}
                    </h4>

                    <div className='flex flex-wrap items-center gap-3 mt-2 text-slate-500 text-xs'>

                      <div className='flex items-center gap-1'>

                        <HardDrive size={12} />

                        {file.size}

                      </div>

                      <div>
                        {file.uploaded}
                      </div>

                    </div>

                  </div>

                </div>

                {/* ACTIONS */}
                <div className='flex items-center gap-2'>

                  {/* VIEW */}
                  <button
                    className='
                    w-10
                    h-10

                    rounded-xl

                    border
                    border-white/[0.06]

                    bg-white/[0.03]

                    flex
                    items-center
                    justify-center

                    text-slate-400

                    hover:text-yellow-400

                    transition-all
                    '
                  >

                    <Eye size={15} />

                  </button>

                  {/* DOWNLOAD */}
                  <button
                    className='
                    w-10
                    h-10

                    rounded-xl

                    border
                    border-white/[0.06]

                    bg-white/[0.03]

                    flex
                    items-center
                    justify-center

                    text-slate-400

                    hover:text-green-400

                    transition-all
                    '
                  >

                    <Download size={15} />

                  </button>

                  {/* DELETE */}
                  <button
                    className='
                    w-10
                    h-10

                    rounded-xl

                    border
                    border-red-500/20

                    bg-red-500/10

                    flex
                    items-center
                    justify-center

                    text-red-400
                    '
                  >

                    <Trash2 size={15} />

                  </button>

                </div>

              </div>

            </motion.div>

          ))}

        </div>

      </div>

    </motion.div>

  )

}