import { useEffect } from "react";
import BrilliantIcon from "../assets/icons/chess-brilliant.svg";
import BlunderIcon from "../assets/icons/chess-blunder.svg";

type NotificationType = {
  time?: string|null;
  type: "change-time" | "invalid-form";
  onClose:()=>void;
};

export function Notification({ time, type,onClose }: NotificationType) {
 
  const initIcon = () => {
    if (type === "change-time") return BrilliantIcon;
    if (type === "invalid-form") return BlunderIcon;
  };
  const initMessage = () => {
    if (type === "change-time") return "Time Changed";
    if (type === "invalid-form") return "Please Specify A Time";
  };
  useEffect(() => {
    const t2 = setTimeout(onClose, 3800);

    return()=>{
      clearTimeout(t2);
    }
  }, []);

  return (
    <div
      className={`flex fixed top-3 left-10 right-10 bg-[#2f2e2e] rounded-xl p-3 gap-2 items-center border-(--color-border) border z-3 toast-life `}
    >
      <div>
        <img src={initIcon()} alt="" className="h-9 w-9" />
      </div>
      <div className="text-white flex flex-col">
        <span className="font-bold">{initMessage()}</span>
        <span className="text-[#aea7a7] text-[0.8rem]">{time}</span>
      </div>
    </div>
  );
}
