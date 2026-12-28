import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { LuTurtle } from "react-icons/lu";
import { GiRabbit } from "react-icons/gi";
import { BsFillLightningFill } from "react-icons/bs";
import type { TimeCtrsType } from "./TimeControlMenu";
import type { TimeCtrType } from "../App";
type TimeCtrProps = {
  timeCtr: TimeCtrsType;
  selectTimeCtr: (time: TimeCtrType | TimeCtrType[]) => void;
  setIsShowTimeMenu: (val: boolean) => void;
};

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
      <path
        d="M7 16h10M7 19h10"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}
dayjs.extend(utc);

export function TimeCtr({
  timeCtr,
  selectTimeCtr,
  setIsShowTimeMenu,
}: TimeCtrProps) {
  const FormatTime = () => {
    if (timeCtr.ms < 59_000) {
      return `${dayjs.utc(timeCtr.ms).format("s")}s+${timeCtr.i / 1000}`;
    }
    if (timeCtr.ms < 3_599_000) {
      return `${dayjs.utc(timeCtr.ms).format("m")}m+${timeCtr.i / 1000}`;
    }
    return `${dayjs.utc(timeCtr.ms).format("h")}h+${timeCtr.i / 1000}`;
  };
  const RenderIcon = () => {
    if (timeCtr.type === "Classical") {
      return <LuTurtle className="mr-3" size="20" />;
    }
    if (timeCtr.type === "Rapid") {
      return <GiRabbit className="mr-3" size="20" />;
    }
    if (timeCtr.type === "Ultra Bullet" || timeCtr.type === "Bullet")
      return <BulletIcon />;
    return <BsFillLightningFill className="mr-3" size="20" />;
  };
  return (
    <div
      onClick={() => {
        selectTimeCtr({ ms: timeCtr.ms, increment: timeCtr.i });
        setIsShowTimeMenu(false);
        localStorage.setItem(
          "last-pick-time",
          JSON.stringify({ ms: timeCtr.ms, increment: timeCtr.i })
        );
      }}
      className="p-4 flex gap-4 hover:bg-[#898989]"
    >
      <RenderIcon />
      <span className="text-[#e4e1e1]">{timeCtr.type}</span>{" "}
      <span className="text-[#e4e1e1]">
        <FormatTime />
      </span>
    </div>
  );
}
