import { useState, useEffect } from 'react';
import { Time } from './components/Time';
import { Menu } from './Menu';
import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc'
import './App.css'
dayjs.extend(utc)
function App() {
  const [players, setPlayers] = useState([
    {
      id: 'player1',
      ms: 5 * 60 * 1000
    }, {
      id: 'player2',
      ms: 10000//5 * 60 * 1000
    }
  ])
  const [nextTurn, setNextTurn] = useState(null)
  const [intervalId, setIntervalId] = useState(null)
  const pressClock = (player: string) => {
    //handle doble press clock
    if (nextTurn && nextTurn !== player) return;
    
    const newTurn = players.find(a => player !== a.id)
    setNextTurn(newTurn.id)
    const timeMs = newTurn.ms + Date.now()

    clearInterval(intervalId)
    setIntervalId(setInterval(() => {
      if(m)
      setPlayers(prev => prev.map((a) => {
        if (a.id !== player) {
          return ({
            ...a,
            ms: timeMs - Date.now()
          })
        }
        return a
      }))
    }, 50))
  }
  
  useEffect(() => {
    
    console.log(dayjs.utc(players[1].ms).format("mm:ss"))
  }, [players])
  return (
    <div className='flex h-full flex-col'>
      <Time position='up' player={players[0]} pressClock={pressClock} />
      <Menu />
      <Time position={null} player={players[1]} pressClock={pressClock} />
    </div>
  )
}

export default App