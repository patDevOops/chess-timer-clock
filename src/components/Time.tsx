import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';
import { GrFlagFill } from "react-icons/gr";

dayjs.extend(utc)
export function Time({ player, pressClock ,currentTurn,flagged}) {
  console.log('curr',currentTurn)
  const FormatTime = () => {
    if (player.ms < 59_999) {
      return (
        <div className="flex gap-0.5 items-end">
          <span>
            {dayjs.utc(player.ms).format('m:ss')}
          </span>
          <span className="text-[2.9rem] mb-[1rem]">
            .{dayjs.utc(player.ms).format('SSS').slice(0, -2)}
          </span>
        </div>
      )
    }
    if (player.ms < 3_600_000) {
      return (
        <div className="flex items-end">
          <span>
            {dayjs.utc(player.ms).format('m:ss')}
          </span>
        </div>
      )
    }
    return (
      <div className="flex items-end text-8xl">
        <span>
          {dayjs.utc(player.ms).format('H:mm:ss')}
        </span>
      </div>
    )
  }
  return (
    <div
      onClick={() => {
        pressClock(player.id)
      }}
      className={`flex relative items-center h-full justify-center ${currentTurn===player.id&&'bg-[#806d6d]'} ${flagged===player.id&&'bg-[#ef5454]'} ${player.id === 'player1' && 'clock-up'}`}>
      {flagged===player.id&&<div className="absolute top-3">
        <GrFlagFill size="80" color="#e4e1e1"/>
      </div>}
      <div className={`text-[#e4e1e1] font-arial text-9xl flex`}>
        <FormatTime/>
      </div>
    </div>
  )
}  