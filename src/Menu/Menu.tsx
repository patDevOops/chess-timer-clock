import {useState} from 'react'
import { IoMdPlay } from "react-icons/io";
import { IoMdPause } from "react-icons/io";
import { FaRegClock } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import {TimeControlMenu}from'./TimeControlMenu';
import { CustomTime } from './CustomTime';
import type { PlayerId, TimeCtrType } from '../App';

type MenuProps = {
  isPlaying:boolean;
  setIsPlaying:(val:boolean)=>void;
  flagged:PlayerId;
  selectTimeCtr:(time: TimeCtrType | TimeCtrType[])=>void;
}
export function Menu({isPlaying,setIsPlaying,flagged,selectTimeCtr}:MenuProps) {
  const [isShowTimeMenu,setIsShowTimeMenu]=useState<boolean>(false);
  const [isShowCustomTime, setIsShowCustomTime] = useState(false);
  return (
    <>
      <TimeControlMenu setIsShowCustomTime={setIsShowCustomTime} isShowCustomTime={isShowCustomTime} isShowTimeMenu={isShowTimeMenu} setIsShowTimeMenu={setIsShowTimeMenu} selectTimeCtr={selectTimeCtr}/>
      <CustomTime setIsShowCustomTime={setIsShowCustomTime} isShowCustomTime={isShowCustomTime} selectTimeCtr={selectTimeCtr}/>
      <div className='flex justify-evenly bg-[#676767] px-2 py-4' >
      <span>
        <IoSettingsOutline
          color="white"
          size="34"
        />
      </span>
      <span onClick={()=>{
      if(!flagged){
        setIsPlaying(!isPlaying)
      }
      }}>
        {isPlaying?<IoMdPause
          color="white"
          size="34" />:<IoMdPlay
          color="white"
          size="34" />}
      </span>
      <span onClick={()=>{
      setIsShowTimeMenu(true)
      }}>
        <FaRegClock
          color="white"
          size="34"
        />
      </span>
    </div>
    </>
  )
}