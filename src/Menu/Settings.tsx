import { Dialog, DialogPanel } from "@headlessui/react";
import { VscDebugRestart } from "react-icons/vsc";
import { MdScreenRotation } from "react-icons/md";
import { useState } from "react";
import type { TimeCtrType } from "../App";
type SettingsType = {
  showSettings: boolean;
  setShowSettings: (val: boolean) => void;
  selectTimeCtr: (time: TimeCtrType | TimeCtrType[]) => void;
};
export function Settings({
  showSettings,
  setShowSettings,
  selectTimeCtr,
}: SettingsType) {
  const [confirmRestart, setConfirmRestart] = useState(false);
  const restart = () => {
    selectTimeCtr(JSON.parse(localStorage.getItem("last-pick-time")!));
    setConfirmRestart(false)
  };
  return (
    <>
      <Dialog
        open={showSettings}
        onClose={() => {
          setShowSettings(false);
        }}
      >
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center">
          <DialogPanel className="flex justify-center flex-col items-center gap-1">
            <div
              onClick={() => {
                setConfirmRestart(true);
                setShowSettings(false);
              }}
              className="p-6"
            >
              <VscDebugRestart className="active:text-[#f9f8f8]" color="#e4e1e1" size="150" />
            </div>
            <div className="p-6">
              <MdScreenRotation color="#e4e1e1" size="150" />
            </div>
          </DialogPanel>
        </div>
      </Dialog>
      <Dialog
        open={confirmRestart}
        onClose={() => {
          setConfirmRestart(false);
        }}
      >
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center">
          <DialogPanel className="bg-(--color-gray) flex flex-col text-(--color-white)  w-[70%]  rounded-lg gap-3">
            <div className="p-2 text-center">
              Are You Sure Do You Want To Restart The Game?
            </div>
            <div className="flex items-stretch overflow-hidden">
              <button
                onClick={() => {
                  setConfirmRestart(false);
                }}
                className="w-full text-[1.1rem] font-semibold hover:bg-[#7e7b7b] p-4 active:bg-[#9e9b9b]"
              >
                No
              </button>
              <button onClick={restart} className="w-full text-[1.1rem] font-semibold hover:bg-[#7e7b7b] p-4 active:bg-[#9e9b9b]">
                Yes
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
    </>
  );
}
