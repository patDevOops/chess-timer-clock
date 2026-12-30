import { useState } from "react";
import { IoMdPlay } from "react-icons/io";
import { IoMdPause } from "react-icons/io";
import { FaRegClock } from "react-icons/fa";
import { IoSettingsOutline } from "react-icons/io5";
import { VscDebugRestart } from "react-icons/vsc";
import { TimeControlMenu } from "./TimeControlMenu";
import { CustomTime } from "./CustomTime";
import { Settings } from "./Settings";
import type { PlayerId, TimeCtrType } from "../App";

type MenuProps = {
  isPlaying: boolean;
  setIsPlaying: (val: boolean) => void;
  flagged: PlayerId;
  selectTimeCtr: (time: TimeCtrType | TimeCtrType[]) => void;
  rotatePlayerClock: boolean | null;
  setRotatePlayerClock: (val: boolean | null) => void;
};
export function Menu({
  isPlaying,
  setIsPlaying,
  flagged,
  selectTimeCtr,
  rotatePlayerClock,
  setRotatePlayerClock,
}: MenuProps) {
  const [isShowTimeMenu, setIsShowTimeMenu] = useState<boolean>(false);
  const [isShowCustomTime, setIsShowCustomTime] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  return (
    <>
      <TimeControlMenu
        setIsShowCustomTime={setIsShowCustomTime}
        isShowTimeMenu={isShowTimeMenu}
        setIsShowTimeMenu={setIsShowTimeMenu}
        selectTimeCtr={selectTimeCtr}
      />
      <CustomTime
        setIsShowCustomTime={setIsShowCustomTime}
        isShowCustomTime={isShowCustomTime}
        selectTimeCtr={selectTimeCtr}
      />
      <Settings
        showSettings={showSettings}
        setShowSettings={setShowSettings}
        selectTimeCtr={selectTimeCtr}
        rotatePlayerClock={rotatePlayerClock}
        setRotatePlayerClock={setRotatePlayerClock}
      />
      <div className="flex justify-evenly bg-[#676767] px-2 py-1 z-1">
        <span
          onClick={() => {
            setShowSettings(true);
          }}
          className={`${isPlaying ? "pointer-events-none opacity-60" : ""} active:bg-(--color-gray-active) rounded-full p-3 transition-colors`}
        >
          <IoSettingsOutline
            className=" transition-transform  active:scale-115 ease-out"
            color="white"
            size="34"
          />
        </span>
        <span
          className="rounded-full p-3 flex items-center justify-center"
          onClick={() => {
            if (!flagged) {
              setIsPlaying(!isPlaying);
            } else {
              selectTimeCtr(
                JSON.parse(localStorage.getItem("last-pick-time")!),
              );
            }
          }}
        >
          {flagged ? (
            <VscDebugRestart color="white" size="34" />
          ) : isPlaying ? (
            <IoMdPause color="white" size="34" />
          ) : (
            <IoMdPlay color="white" size="34" />
          )}
        </span>
        <span
          className={`${isPlaying ? "pointer-events-none opacity-60" : ""} active:bg-(--color-gray-active) rounded-full p-3`}
          onClick={() => {
            setIsShowTimeMenu(true);
          }}
        >
          <FaRegClock
            className=" transition-transform  active:scale-115 ease-out"
            color="white"
            size="34"
          />
        </span>
      </div>
    </>
  );
}
