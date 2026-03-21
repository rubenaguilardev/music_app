import { IoIosArrowDropleft, IoIosArrowDropright } from "react-icons/io"

const Navbar = () => {
  return (
    <>
      <div className="w-full flex justify-between items-center font-semibold">
        <div className="flex items-center gap-2 ">
          <IoIosArrowDropleft className="h-6 w-6 cursor-pointer" />
          <IoIosArrowDropright className="h-6 w-6 cursor-pointer"/>
        </div>
      </div>
    </>
  )
}

export default Navbar