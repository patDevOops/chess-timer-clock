import { IoMdPlay } from "react-icons/io";
import { FaRegClock } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";

export function Menu() {
  
  return (
    <div className='flex justify-evenly bg-[#676767] px-2 py-3' >
      <span>
        <IoSettingsOutline
          color="white"
          size="34"
        />
      </span>
      <span>
        <IoMdPlay
          color="white"
          size="34" />
      </span>
      <span>
        <FaRegClock
          color="white"
          size="34"
        />
      </span>
    </div>
  )
}