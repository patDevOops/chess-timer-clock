import { Dialog, DialogPanel } from '@headlessui/react';
import { LuTurtle } from "react-icons/lu";
import { GiRabbit } from "react-icons/gi";
import { BsFillLightningFill } from "react-icons/bs";
import { AiOutlineBars } from "react-icons/ai";

function BulletIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="currentColor"
      className="mr-3 shrink-0"
    >
      <path d="M7 21V11.5c0-1.1.4-2.2 1.1-3L12 3l3.9 5.5c.7.8 1.1 1.9 1.1 3V21H7Z" />
      <path d="M7 16h10M7 19h10" fill="none" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function TimeControlMenu({ isShowTimeMenu, setIsShowTimeMenu,selectTimeCtr }) {
  return (
    <Dialog
      open={isShowTimeMenu} onClose={() => { setIsShowTimeMenu(false) }}>
      <div className="fixed inset-0 bg-black/10">
        <DialogPanel className="rounded-lg absolute top-[60px] bottom-[60px] right-[50px] left-[50px] bg-[#676767] overflow-scroll">
          <div className="text-[#f5a308] font-semibold">
            <div 
              onClick={()=>{
                selectTimeCtr(5_400_000)
              }}
              className="p-4 flex gap-4 hover:bg-[#898989]">
              <LuTurtle className="mr-3" size='20'/>
              <span>Classical</span> <span>1h+30</span>
            </div>
            
            <div 
              onClick={()=>{
                selectTimeCtr(1_800_000)
              }}
              className="p-4 flex gap-4 hover:bg-[#898989]">
              <LuTurtle className="mr-3" size='20'/>
              <span>Classical</span> <span>30m+0</span>
            </div>
            
            <div 
              onClick={()=>{
                selectTimeCtr(5_400_000)
              }}
              className="p-4 flex gap-4 hover:bg-[#898989]">
              <GiRabbit className="mr-3" size='20'/><span>Rapid</span> <span>15m+10</span>
            </div>
            
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <GiRabbit className="mr-3" size='20'/><span>Rapid</span> <span>15m+0</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <GiRabbit className="mr-3" size='20'/><span>Rapid</span> <span>10m+5</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <GiRabbit className="mr-3" size='20'/><span>Rapid</span> <span>10m+0</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <BsFillLightningFill className="mr-3" size='20'/><span>Blitz</span> <span>5m+3</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <BsFillLightningFill className="mr-3" size='20'/><span>Blitz</span> <span>5m+0</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <BsFillLightningFill className="mr-3" size='20'/><span>Blitz</span> <span>3m+2</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <BsFillLightningFill className="mr-3" size='20'/><span>Blitz</span> <span>3m+1</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <BsFillLightningFill className="mr-3" size='20'/><span>Blitz</span> <span>3m+0</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <BulletIcon />
              <span>Bullet</span> <span>1m+1</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <BulletIcon />
              <span>Bullet</span> <span>1m+0</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]">
              <BulletIcon />
              <span>Bullet</span> <span>30s+1</span>
            </div>
            <div className="hover:bg-[#898989] p-4 flex gap-4">
              <BulletIcon />
              <span>Bullet</span> <span>30s+0</span>
            </div>
            <div className="hover:bg-[#898989] p-4 flex gap-4">
              <BulletIcon />
              <span>Ultra Bullet</span> <span>15s+0</span>
            </div>
            <div className="p-4 flex gap-4 hover:bg-[#898989]"><AiOutlineBars className="mr-3" size='20'/>Custom</div>
          </div>
        </DialogPanel>
      </div>
    </Dialog>
  )
}
