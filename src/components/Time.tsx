export function Time({position,player,pressClock}) {
  
  return (
    <div
      onClick={()=>{
        console.log('press')
        pressClock(player.id)
      }}
      className='flex items-center h-full justify-center'>
      <p className={`text-white font-mono text-9xl ${position === 'up' && 'clock-up'}`}>3:00</p>
    </div>
  )
}