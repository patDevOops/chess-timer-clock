import type { TimeType, ClickDecIncType, TimeCtrFormType } from "./CustomTime";
type TimeFormElemType = {
  type: TimeType;
  player: string;
  clickDecInc: ClickDecIncType;
  timeCtrForms: TimeCtrFormType;
  timeCtrForms2: TimeCtrFormType;
  inputForm: (
    player: string,
  ) => (event: React.ChangeEvent<HTMLInputElement>) => void;
};
export function TimeFormElem({
  type,
  player,
  clickDecInc,
  timeCtrForms,
  timeCtrForms2,
  inputForm,
}: TimeFormElemType) {
  return (
    <div className="w-[30%]">
      <p className="text-[#e4e1e1] text-[0.86rem] text-center">
        {type.charAt(0).toUpperCase() + type.slice(1)}
      </p>
      <div className="flex">
        <button
          onClick={() => {
            clickDecInc(type, player, "decrease");
          }}
          className="bg-[#757575] text-[#e4e1e1] p-1 px-1.5 w-[35%] rounded-l-lg font-semibold text-[1.1rem] active:bg-[#8a8888] cursor-pointer"
        >
          -
        </button>
        <input
          onChange={inputForm(player)}
          name={type}
          value={
            player === "player2" ? timeCtrForms2[type] : timeCtrForms[type]
          }
          className="w-[30%] bg-[#514e4e] text-center text-white font-bold"
        />
        <button
          onClick={() => {
            clickDecInc(type, player, "increase");
          }}
          className="bg-[#757575] p-1 px-1.5 text-[#e4e1e1] w-[35%] rounded-r-lg font-semibold  text-[1.1rem] active:bg-[#8a8888] cursor-pointer"
        >
          +
        </button>
      </div>
    </div>
  );
}
