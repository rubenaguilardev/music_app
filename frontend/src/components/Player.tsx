import mv  from '../assets/mv.jpg'
import { FaShuffle, FaCirclePlay, FaRepeat, FaMicrophone } from 'react-icons/fa6'
import { GiPreviousButton , GiNextButton } from "react-icons/gi"
import { HiOutlineQueueList } from "react-icons/hi2"
import { MdSpeakerGroup, MdFullscreen } from "react-icons/md"
import { IoIosVolumeHigh } from "react-icons/io"

const songData = [
  {
    title: 'The Iron Rose',
    band: 'The Mars Volta',
    image: mv,
  }
]


const Player = () => {
  return (
    <section className="h-[10%] bg-black flex justify-between items-center text-white px-4">
      <div className="hidden lg:flex items-center gap-4">
        <img className='w-12' src={songData[0].image} alt='' />
        <div>
          <p>{songData[0].title}</p>
          <p>{songData[0].band}</p>
        </div>
      </div>
      <div className='hidden lg:flex flex-col items-center gap-4'>
        <div className='flex gap-4'>
          <FaShuffle className='w-5 h-5 cursor-pointer' />
          <GiPreviousButton className='w-5 h-5 cursor-pointer' />
          <FaCirclePlay className='w-5 h-5 cursor-pointer' />
          <GiNextButton className='w-5 h-5 cursor-pointer' />
          <FaRepeat className='w-5 h-5 cursor-pointer' />
        </div>
        <div className='flex items-center gap-5'>
          <p>1:06</p>
          <div className='w-[60vw] max-w-125 bg-gray-300 rounded-full cursor-pointer'>
            <hr className='h-1 border-none w-20 bg-green-800 rounded-full'/>
          </div>
          <p>3:21</p>
        </div>
      </div>
      <div className='hidden lg:flex items-center gap-2 opacity-75'>
        <FaMicrophone />
        <HiOutlineQueueList />
        <MdSpeakerGroup />
        <IoIosVolumeHigh />
        <div className='w-20 bg-slate-50 h-1 rounded'></div>
        <MdFullscreen />
      </div>
    </section>  
  )
}

export default Player