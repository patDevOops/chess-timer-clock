import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc'

dayjs.extend(utc)
export function Time({player,pressClock}) {
  
  return (
    <div
      onClick={()=>{
        console.log('press')
        pressClock(player.id)
      }}
      className='flex items-center h-full justify-center'>
      <p className={`text-white font-mono text-9xl ${player.id === 'player1' && 'clock-up'}`}>{dayjs.utc(player.ms).format('m:ss')}</p>
    </div>
  )
}