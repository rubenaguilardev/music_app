import { GoHome, GoSearch, GoStack } from 'react-icons/go'
import { FaLongArrowAltRight, FaPlus} from 'react-icons/fa'

const Sidebar = () => {
  return (
    <section className="w-[25%] h-full hidden lg:flex flex-col text-white p-2 gap-2">
      <div className="bg-[#121212] h-[15%] rounded flex flex-col justify-around">
        <div className="flex items-center gap-3 pl-8 cursor-pointer">
          <GoHome className='w-6 h-6'/>
          <p className="font-bold">Home</p>
        </div>
        <div className="flex items-center gap-3 pl-8 cursor-pointer">
          <GoSearch className='w-6 h-6'/>
          <p className="font-bold">Search</p>
        </div>
      </div>
      <div className='h-[85%] bg-[#121212] rounded'>
        <div className='p-4 flex items-center justify-between'>
          <div className='flex items-center gap-3'>
            <GoStack className='w-6 h-6'/>
            <p className='font-semibold'>Your Library</p>
          </div>
          <div className='flex items-center gap-3'>
            <FaLongArrowAltRight className='w-6 h-6' />
            <FaPlus className='h-5 w-5' />
          </div>
        </div>
        <div className='flex flex-col items-start justify-start p-4 bg-[#242424] m-2 rounded font-semibold gap-1'>
          <h1>Create your first playlist</h1>
          <p className='font-light'>it's easy we'll help you</p>
          <button className='px-4 py-1.5 bg-white text-[15px] text-black rounded-full mt-4'>Create Playlist</button>
        </div>
      </div>
    </section>
  )
}

export default Sidebar