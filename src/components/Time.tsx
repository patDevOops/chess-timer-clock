import { GrFlagFill } from "react-icons/gr";
import { FormatTime } from "./FormatTime";
import type { Players, PlayerId } from "../App";
type TimeProps = {
  player: Players;
  pressClock: (player: PlayerId) => void;
  currentTurn: PlayerId;
  flagged: PlayerId;
  rotatePlayerClock: boolean | null;
};

export function Time({
  player,
  pressClock,
  currentTurn,
  flagged,
  rotatePlayerClock,
}: TimeProps) {
  const rotateClass =
    rotatePlayerClock === null
      ? "clock-right"
      : rotatePlayerClock
        ? "clock-left"
        : player.id === "player1"
          ? "clock-up"
          : "";
  return (
    <div
      onClick={() => {
        pressClock(player.id);
      }}
      className={`flex relative items-center h-full w-full justify-center ${currentTurn === player.id && "bg-[#806d6d]"} ${flagged === player.id && "bg-[#ef5454]"}`}
    >
      {flagged === player.id && (
        <div className="absolute top-3">
          <GrFlagFill size="80" color="#e4e1e1" />
        </div>
      )}
      <div
        className={`${rotateClass} text-[#e4e1e1] text-9xl flex`}
      >
        <FormatTime ms={player.ms} />
      </div>
    </div>
  );
}
