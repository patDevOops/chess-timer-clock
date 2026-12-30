import { useState, useEffect } from "react";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import { Dialog, DialogPanel, Switch } from "@headlessui/react";
import { FaArrowDownLong } from "react-icons/fa6";
import { FaArrowUpLong } from "react-icons/fa6";
import type { TimeCtrType } from "../App";
import { TimeFormElem } from "./TimeFormElem";
import { Notification } from "../components/Notification";

dayjs.extend(utc);
export type ClickDecIncType = (
  type: TimeType,
  player: string,
  action: string,
) => void;
export type TimeCtrFormType = {
  hours: number | "";
  minutes: number | "";
  seconds: number | "";
  increment?: number | "";
};
export type TimeType = "hours" | "minutes" | "seconds" | "increment";
type CustomTimeType = {
  selectTimeCtr: (time: TimeCtrType | TimeCtrType[]) => void;
  isShowCustomTime: boolean;
  setIsShowCustomTime: (val: boolean) => void;
};
export function CustomTime({
  selectTimeCtr,
  isShowCustomTime,
  setIsShowCustomTime,
}: CustomTimeType) {
  const [showNotifInvalid, setShowNotifInvalid]=useState(false);
  const [showNotifSuccess,setShowNotifSuccess]=useState(false);
  const getLastPlayerTime = (a?: boolean) => {
    const lastTime = JSON.parse(localStorage.getItem("last-pick-time")!);
    if (!lastTime) return null;
    console.log(lastTime);
    if (!Array.isArray(lastTime)) {
      return {
        hours: Math.floor(lastTime.ms / 3_600_000),
        minutes: Number(dayjs.utc(lastTime.ms).format("m")),
        seconds: Number(dayjs.utc(lastTime.ms).format("s")),
        increment: lastTime.increment / 1000,
      };
    }
    const [player1, player2] = lastTime;
    if (a) {
      return {
        hours: Math.floor(player1.ms / 3_600_000),
        minutes: Number(dayjs.utc(player1.ms).format("m")),
        seconds: Number(dayjs.utc(player1.ms).format("s")),
        increment: player1.increment / 1000,
      };
    } else {
      return {
        hours: Math.floor(player2.ms / 3_600_000),
        minutes: Number(dayjs.utc(player2.ms).format("m")),
        seconds: Number(dayjs.utc(player2.ms).format("s")),
        increment: player2.increment / 1000,
      };
    }
  };
  const [timeCtrForms, setTimeCtrForms] = useState<TimeCtrFormType>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    increment: 0,
  });
  const [timeCtrForms2, setTimeCtrForms2] = useState<TimeCtrFormType>({
    hours: 0,
    minutes: 0,
    seconds: 0,
    increment: 0,
  });
  const [isSameTime, setIsSameTime] = useState(false);

  const timeTypes: TimeType[] = ["hours", "minutes", "seconds"];
  const inputForm =
    (player: string) => (event: React.ChangeEvent<HTMLInputElement>) => {
      const name = event.target.name;
      const value = Number(event.target.value);
      if (!value && event.target.value !== "") return;

      if (value > 59 && name !== "increment") return;
      if (isSameTime) {
        setTimeCtrForms2((prev) => ({ ...prev, [name]: value ? value : "" }));
        setTimeCtrForms((prev) => ({ ...prev, [name]: value ? value : "" }));
        return;
      }
      if (player === "player2") {
        setTimeCtrForms2((prev) => ({ ...prev, [name]: value ? value : "" }));
      } else {
        setTimeCtrForms((prev) => ({ ...prev, [name]: value ? value : "" }));
      }
    };

  const clickDecInc = (type: TimeType, player: string, action: string) => {
    const value =
      player === "player2" ? timeCtrForms2[type] : timeCtrForms[type];
    if (player === "player2") {
      //ths fcking hardcoded nested if else i didnt do it agaim
      if (value === 0 || value === "") {
        setTimeCtrForms2((prev) => ({
          ...prev,
          [type]: action === "increase" ? 1 : 59,
        }));
        return;
      }
      if (type !== "increment" && value! >= 59) {
        setTimeCtrForms2((prev) => ({
          ...prev,
          [type]: action === "increase" ? 0 : value! - 1,
        }));
        return;
      }
      setTimeCtrForms2((prev) => ({
        ...prev,
        [type]: action === "increase" ? value! + 1 : value! - 1,
      }));
    } else {
      if (value === 0 || value === "") {
        setTimeCtrForms((prev) => ({
          ...prev,
          [type]: action === "increase" ? 1 : 59,
        }));
        return;
      }
      if (type !== "increment" && value === 59) {
        setTimeCtrForms((prev) => ({
          ...prev,
          [type]: action === "increase" ? 0 : value - 1,
        }));
        return;
      }
      setTimeCtrForms((prev) => ({
        ...prev,
        [type]: action === "increase" ? value! + 1 : value! - 1,
      }));
    }
  };
  const formatTime = (time: TimeCtrFormType) => {
    return `${time.hours ? time.hours + " h" : ""} ${time.minutes + " min"} ${!time.hours ? time.seconds + " sec" : ""}`;
  };

  const proceed = () => {
    const { hours, minutes, seconds, increment } = timeCtrForms;

    const hours2 = timeCtrForms2.hours;
    const minutes2 = timeCtrForms2.minutes;
    const seconds2 = timeCtrForms2.seconds;
    const increment2 = timeCtrForms2.increment;

    const ms =
      (hours ? hours * 3_600_000 : 0) +
      (minutes ? minutes * 60_000 : 0) +
      (seconds ? seconds * 1000 : 0);
    const ms2 =
      (hours2 ? hours2 * 3_600_000 : 0) +
      (minutes2 ? minutes2 * 60_000 : 0) +
      (seconds2 ? seconds2 * 1000 : 0);
    if (!ms || !ms2) {
      setShowNotifInvalid(true)
      return;
    }

    selectTimeCtr([
      { ms, increment: increment ? increment * 1000 : 0 },
      { ms: ms2, increment: increment2 ? increment2 * 1000 : 0 },
    ]);
    localStorage.setItem(
      "last-pick-time",
      JSON.stringify([
        { ms, increment: increment ? increment * 1000 : 0 },
        { ms: ms2, increment: increment2 ? increment2 * 1000 : 0 },
      ]),
    );
    setIsShowCustomTime(false);
    setShowNotifSuccess(true)
  };
  const resetForm = () => {
    setTimeCtrForms({
      hours: 0,
      minutes: 0,
      seconds: 0,
      increment: 0,
    });
    setTimeCtrForms2({
      hours: 0,
      minutes: 0,
      seconds: 0,
      increment: 0,
    });
  };
  useEffect(() => {
    if (isSameTime) {
      setTimeCtrForms2(timeCtrForms);
    }
  }, [timeCtrForms]);
  useEffect(() => {
    if (getLastPlayerTime(true)) {
      setTimeCtrForms(getLastPlayerTime(true)!);
    }
    if (getLastPlayerTime(false)) {
      setTimeCtrForms2(getLastPlayerTime(false)!);
    }
  }, [isShowCustomTime]);

  return (
    <>
      {showNotifInvalid && (
        <Notification
          type="invalid-form"
          onClose={() => {
            setShowNotifInvalid(false);
          }}
        />
      )}
      {showNotifSuccess && (
        <Notification
          type="change-time"
          onClose={() => {
            setShowNotifSuccess(false);
          }}
        />
      )}
      <Dialog
        open={isShowCustomTime}
        onClose={() => {
          setIsShowCustomTime(false);
        }}
      >
        <div className="fixed inset-0 bg-black/20 z-1">
          <DialogPanel className="absolute bottom-0 top-[20dvh] right-0 left-0 bg-[#676767] rounded-t-lg px-2 py-4 flex flex-col gap-3">
            <div className="h-[10%] flex gap-1 items-center">
              <Switch
                checked={isSameTime}
                onChange={setIsSameTime}
                className="group inline-flex h-6 w-11 cursor-pointer items-center rounded-full bg-gray-200 transition data-checked:bg-(--text-orange)"
              >
                <span className="size-4 translate-x-1 rounded-full bg-white transition group-data-checked:translate-x-6" />
              </Switch>
              <span className="text-(--text-white) font-semibold text-[0.9rem]">
                Same time for both players
              </span>
            </div>
            <div className="player1 h-[35%] bg-[#605e5eda] rounded-2xl p-2 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <span className="text-[#f5a308] font-bold">Player 1</span>
                <span>
                  <FaArrowUpLong color="white" size="18" />
                </span>
              </div>

              <div className="flex gap-2">
                {timeTypes.map((type) => {
                  return (
                    <TimeFormElem
                      type={type}
                      key={type}
                      player="player1"
                      clickDecInc={clickDecInc}
                      timeCtrForms={timeCtrForms}
                      timeCtrForms2={timeCtrForms2}
                      inputForm={inputForm}
                    />
                  );
                })}
              </div>

              <div className="flex gap-2">
                <TimeFormElem
                  type="increment"
                  player="player1"
                  clickDecInc={clickDecInc}
                  timeCtrForms={timeCtrForms}
                  timeCtrForms2={timeCtrForms2}
                  inputForm={inputForm}
                />

                <div className="text-[#efe6e6] text-[0.9rem] mt-4">
                  <div className="flex gap-1">
                    <span>Time:</span>
                    <span className="text-(--text-orange) font-bold">
                      {formatTime(timeCtrForms)}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <span>Increment:</span>
                    <span className="text-(--text-orange) font-bold">
                      {timeCtrForms.increment} sec
                    </span>
                    <span>per move</span>
                  </div>
                </div>
              </div>
            </div>

            <div
              className={`player2 h-[35%] bg-[#605e5eda]  rounded-2xl p-2 ${isSameTime ? "pointer-events-none opacity-70" : ""}`}
            >
              <div className="flex items-center gap-2">
                <span className="text-[#f5a308] font-bold">Player 2</span>
                <span>
                  <FaArrowDownLong color="white" size="18" />
                </span>
              </div>
              <div className="flex gap-2">
                {timeTypes.map((type) => {
                  return (
                    <TimeFormElem
                      type={type}
                      key={type}
                      player="player2"
                      clickDecInc={clickDecInc}
                      timeCtrForms={timeCtrForms}
                      timeCtrForms2={timeCtrForms2}
                      inputForm={inputForm}
                    />
                  );
                })}
              </div>

              <div className="flex gap-2">
                <TimeFormElem
                  type="increment"
                  player="player2"
                  clickDecInc={clickDecInc}
                  timeCtrForms={timeCtrForms}
                  timeCtrForms2={timeCtrForms2}
                  inputForm={inputForm}
                />

                <div className="text-[#efe6e6] text-[0.9rem] mt-4">
                  <div className="flex gap-1">
                    <span>Time:</span>
                    <span className="text-(--text-orange) font-bold">
                      {formatTime(timeCtrForms2)}
                    </span>
                  </div>
                  <div className="flex gap-1">
                    <span>Increment:</span>
                    <span className="text-(--text-orange) font-bold">
                      {timeCtrForms2.increment} sec
                    </span>
                    <span>per move</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="h-[15%] flex text-(--text-white) bg-[#605e5eda] absolute bottom-0 left-0 right-0 gap-3 items-center justify-between">
              <button
                onClick={resetForm}
                className="w-[40%] mx-2 py-2 border border-[#bdbbbb] rounded-lg"
              >
                Reset
              </button>
              <button
                onClick={proceed}
                className="w-[60%] bg-(--text-orange) font-bold text-black rounded-lg mx-2 py-2"
              >
                Done
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
