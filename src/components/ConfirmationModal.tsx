import { Dialog, DialogPanel } from "@headlessui/react";
type ConfirmationModal = {
  open: boolean;
  onClose: (val:boolean) => void;
  text: string;
  onNo: () => void | unknown;
  onYes: () => void | unknown;
};
export function ConfirmationModal({open,onClose,text,onNo,onYes}:ConfirmationModal) {
  return(
    <Dialog
        open={open}
        onClose={() => {
          onClose(false);
        }}
      >
        <div className="fixed inset-0 bg-black/80 flex justify-center items-center z-1">
          <DialogPanel className="bg-(--color-gray) flex flex-col text-(--color-white)  w-[70%]  rounded-lg gap-3">
            <div className="p-2 text-center">
              {text}
            </div>
            <div className="flex items-stretch overflow-hidden">
              <button
                onClick={onNo}
                className="w-full text-[1.1rem] font-semibold hover:bg-[#7e7b7b] p-4 active:bg-[#9e9b9b]"
              >
                No
              </button>
              <button
                onClick={onYes}
                className="w-full text-[1.1rem] font-semibold hover:bg-[#7e7b7b] p-4 active:bg-[#9e9b9b]"
              >
                Yes
              </button>
            </div>
          </DialogPanel>
        </div>
      </Dialog>
  )
}