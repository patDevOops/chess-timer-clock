import { Dialog, DialogPanel } from "@headlessui/react";
import { VscDebugRestart } from "react-icons/vsc";
import { MdScreenRotation } from "react-icons/md";
import { useState, useEffect } from "react";
import { RxReset } from "react-icons/rx";
import { ConfirmationModal } from "../components/ConfirmationModal";
import type { TimeCtrType } from "../App";
type SettingsType = {
  showSettings: boolean;
  setShowSettings: (val: boolean) => void;
  selectTimeCtr: (time: TimeCtrType | TimeCtrType[]) => void;
  rotatePlayerClock: boolean | null;
  setRotatePlayerClock: (val: boolean | null) => void;
};
export function Settings({
  showSettings,
  setShowSettings,
  selectTimeCtr,
  rotatePlayerClock,
  setRotatePlayerClock,
}: SettingsType) {
  const [confirmRestart, setConfirmRestart] = useState(false);
  const [showConfirmReset, setShowConfirmReset] = useState(false);
  const restart = () => {
    selectTimeCtr(JSON.parse(localStorage.getItem("last-pick-time")!));
    setConfirmRestart(false);
  };
  const rotateClock = () => {
    if (rotatePlayerClock === null) {
      setRotatePlayerClock(false);
      return;
    }
    if (rotatePlayerClock) {
      setRotatePlayerClock(null);
    }
    if (!rotatePlayerClock) {
      setRotatePlayerClock(true);
    }
  };
  useEffect(() => {}, [rotatePlayerClock]);
  return (
    <>
      <Dialog
        open={showSettings}
        onClose={() => {
          setShowSettings(false);
        }}
      >
        <div className="fixed inset-0 bg-black/70 flex justify-center items-center z-1">
          <DialogPanel className="flex justify-center flex-col items-center gap-1">
            <div
              onClick={() => {
                setConfirmRestart(true);
                setShowSettings(false);
              }}
              className="p-6"
            >
              <VscDebugRestart
                className="active:text-[#f9f8f8]"
                color="#e4e1e1"
                size="150"
              />
            </div>

            <div onClick={rotateClock} className="p-6">
              <MdScreenRotation color="#e4e1e1" size="150" />
            </div>

            <div
              onClick={() => {
                setShowConfirmReset(true);
              }}
              className="absolute right-2 top-2"
            >
              <RxReset color="#cd7171" size="50" />
            </div>
          </DialogPanel>
        </div>
      </Dialog>

      <ConfirmationModal
        open={confirmRestart}
        onClose={setConfirmRestart}
        onNo={() => {
          setConfirmRestart(false);
        }}
        onYes={restart}
        text={"Are You Sure Do You Want To Restart The Game?"}
      />
      <ConfirmationModal
        open={showConfirmReset}
        onClose={setShowConfirmReset}
        onNo={() => {
          setShowConfirmReset(false);
        }}
        text={`Reset All Data?\n
      If You Encountered A Bugs This Might Be Fixed`}
        onYes={() => {
          localStorage.clear();
          setShowConfirmReset(false);
          window.location.reload();
        }}
      />

      {/*<Dialog
        open={confirmRestart}
        onClose={() => {
          setConfirmRestart(false);
        }}
      >
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-1">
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
              <button
                onClick={restart}
                className="w-full text-[1.1rem] font-semibold hover:bg-[#7e7b7b] p-4 active:bg-[#9e9b9b]"
              >
                Yes
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>*/}
    </>
  );
}
