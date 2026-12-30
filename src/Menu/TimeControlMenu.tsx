import { Dialog, DialogPanel } from "@headlessui/react";
import { useState } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { Notification } from "../components/Notification";
import { AiOutlineBars } from "react-icons/ai";
import { TimeCtr } from "./TimeCtr";
import type { TimeCtrType } from "../App";

type TimeControlMenuProps = {
  isShowTimeMenu: boolean;
  setIsShowTimeMenu: (val: boolean) => void;
  selectTimeCtr: (time: TimeCtrType | TimeCtrType[]) => void;
  setIsShowCustomTime: (val: boolean) => void
};
export type TimeCtrsType = {
  id: string;
  type: "Classical" | "Rapid" | "Blitz" | "Bullet" | "Ultra Bullet";
  ms: number;
  i: number;
};
dayjs.extend(utc);
export function TimeControlMenu({
  isShowTimeMenu,
  setIsShowTimeMenu,
  selectTimeCtr,
  setIsShowCustomTime,
}: TimeControlMenuProps) {
   const [showNotif, setShowNotif] = useState(false);
   const [formatOfTime,setFormatOfTime]=useState<string|null>(null)
  const [timeCtrs] = useState<TimeCtrsType[]>([
    {
      id: "classical-1h+30",
      type: "Classical",
      ms: 5_400_000,
      i: 30_000,
    },
    {
      id: "classical-30m+0",
      type: "Classical",
      ms: 1_800_000,
      i: 0,
    },
    {
      id: "rapid-15m+10",
      type: "Rapid",
      ms: 5_400_000,
      i: 10_000,
    },
    {
      id: "rapid-15m+0",
      type: "Rapid",
      ms: 900_000,
      i: 0,
    },
    {
      id: "rapid-10m+5",
      type: "Rapid",
      ms: 600_000,
      i: 5000,
    },
    {
      id: "rapid-10m+0",
      type: "Rapid",
      ms: 600_000,
      i: 0,
    },
    {
      id: "blitz-5m+3",
      type: "Blitz",
      ms: 300_000,
      i: 3000,
    },
    {
      id: "blitz-5m+0",
      type: "Blitz",
      ms: 300_000,
      i: 0,
    },
    {
      id: "blitz-3m+2",
      type: "Blitz",
      ms: 180_000,
      i: 2000,
    },
    {
      id: "blitz-3m+1",
      type: "Blitz",
      ms: 180_000,
      i: 3000,
    },
    {
      id: "blitz-3m+0",
      type: "Blitz",
      ms: 180_000,
      i: 0,
    },
    {
      id: "bullet-1m+1",
      type: "Bullet",
      ms: 60_000,
      i: 1000,
    },
    {
      id: "bullet-1m+0",
      type: "Bullet",
      ms: 60_000,
      i: 0,
    },
    {
      id: "bullet-30s+1",
      type: "Bullet",
      ms: 30_000,
      i: 1000,
    },
    {
      id: "bullet-30s+0",
      type: "Bullet",
      ms: 30_000,
      i: 0,
    },
    {
      id: "ultra-bullet-15s+0",
      type: "Ultra Bullet",
      ms: 15_000,
      i: 0,
    },
  ]);
  
  return (
    <>
      {showNotif && (
        <Notification
          type="change-time"
          onClose={() => {
            setShowNotif(false);
          }}
          time={formatOfTime}
        />
      )}
      <Dialog
        open={isShowTimeMenu}
        onClose={() => {
          setIsShowTimeMenu(false);
        }}
      >
        <div className="fixed inset-0 bg-black/10 z-1">
          <DialogPanel className="rounded-lg absolute top-[60px] bottom-[60px] right-[50px] left-[50px] bg-[#676767] overflow-scroll">
            <div className="text-[#f5a308] font-semibold">
              {timeCtrs.map((timeCtr) => {
                 const formatTime = () => {
                   if (timeCtr.ms < 59_000) {
                     return `${dayjs.utc(timeCtr.ms).format("s")}s+${timeCtr.i / 1000}`;
                   }
                   if (timeCtr.ms < 3_599_000) {
                     return `${dayjs.utc(timeCtr.ms).format("m")}m+${timeCtr.i / 1000}`;
                   }
                   return `${dayjs.utc(timeCtr.ms).format("h")}h+${timeCtr.i / 1000}`;
                 };
                return (
                  <TimeCtr
                    timeCtr={timeCtr}
                    selectTimeCtr={selectTimeCtr}
                    key={timeCtr.id}
                    setIsShowTimeMenu={setIsShowTimeMenu}
                    setShowNotif={setShowNotif}
                    formatTime={formatTime}
                    setFormatOfTime={setFormatOfTime}
                  />
                );
              })}
              <div
                onClick={() => {
                  setIsShowCustomTime(true);
                  setIsShowTimeMenu(false);
                }}
                className="p-4 flex gap-4 hover:bg-[#898989]"
              >
                <AiOutlineBars className=" mr-3" size="20" />
                <span className="text-[#e4e1e1]">Custom</span>
              </div>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
