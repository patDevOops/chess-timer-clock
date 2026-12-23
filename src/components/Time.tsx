import { GrFlagFill } from "react-icons/gr";
import {FormatTime}from'./FormatTime';
import type { Players, PlayerId } from '../App';
type TimeProps = {
  player: Players;
  pressClock: (player: 'player1|player2') => void;
  currentTurn: PlayerId;
  flagged: PlayerId;
}

export function Time({ player, pressClock, currentTurn, flagged }: TimeProps) {

  return (
    <div
      onClick={() => {
        pressClock(player.id)
      }}
      className={`flex relative items-center h-full justify-center ${currentTurn === player.id && 'bg-[#806d6d]'} ${flagged === player.id && 'bg-[#ef5454]'} ${player.id === 'player1' && 'clock-up'}`}>
      {flagged === player.id && <div className="absolute top-3">
        <GrFlagFill size="80" color="#e4e1e1" />
      </div>}
      <div className={`text-[#e4e1e1] font-arial text-9xl flex`}>
        <FormatTime ms={player.ms} />
      </div>
    </div>
  )
}  