import { useState, useEffect } from "react";
import { Time } from "./components/Time";
import { Menu } from "./Menu/Menu";
import dayjs from "dayjs";
import utc from "dayjs/plugin/utc";
import "./App.css";

dayjs.extend(utc);
export type PlayerId = "player1" | "player2" | null | undefined;
export type Players = {
  id: "player1" | "player2";
  ms: number;
  increment: number;
};
export type TimeCtrType = { ms: number; increment: number };
function App() {
  const [players, setPlayers] = useState<Players[]>(
    JSON.parse(localStorage.getItem("last-player-time")!) || [
      {
        id: "player1",
        ms: 60 * 10000,
        increment: 0,
      },
      {
        id: "player2",
        ms: 60 * 10000, //5 * 60 * 1000
        increment: 0,
      },
    ],
  );
  const [flagged, setFlagged] = useState<PlayerId>(
    JSON.parse(localStorage.getItem("last-flagged")!),
  );
  const [currentTurn, setCurrentTurn] = useState<PlayerId>(
    JSON.parse(localStorage.getItem("last-player-turn")!),
  );
  const [intervalId, setIntervalId] = useState<number | undefined>(undefined);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [rotatePlayerClock, setRotatePlayerClock] = useState<boolean|null>(false);
  const selectTimeCtr = (time: TimeCtrType | TimeCtrType[]) => {
    if (!time) return console.log("no last time selected");
    setFlagged(null);
    if (!Array.isArray(time)) {
      setPlayers(
        players.map((a) => {
          return { ...a, ms: time.ms, increment: time.increment };
        }),
      );
    } else {
      //if custom time ctr
      setPlayers(
        players.map((a, i) => {
          return { ...a, ms: time[i].ms, increment: time[i].increment };
        }),
      );
    }
  };

  const startTimer = (player: PlayerId) => {
    const newTurn: Players = players.find((a) => player !== a.id)!;
    setCurrentTurn(newTurn?.id);
    const timeMs = newTurn.ms + Date.now();

    clearInterval(intervalId);

    setIntervalId(
      setInterval(() => {
        setPlayers((prev) =>
          prev.map((a) => {
            if (a.id !== player) {
              return {
                ...a,
                ms: timeMs - Date.now(),
              };
            }
            return a;
          }),
        );
      }, 50),
    );
  };

  const pressClock = (player: PlayerId) => {
    //stop working when player got flagged down
    if (flagged) return;
    setIsPlaying(true);
    //handle doble press clock
    if (currentTurn && currentTurn !== player) return;
    //add increment

    setPlayers((prev) =>
      prev.map((a) => {
        if (player === a.id) {
          return { ...a, ms: a.ms + a.increment };
        }
        return a;
      }),
    );
    startTimer(player);
  };
  useEffect(() => {
    localStorage.setItem("last-player-time", JSON.stringify(players));
    localStorage.setItem("last-flagged", JSON.stringify(flagged));
    localStorage.setItem("last-player-turn", JSON.stringify(currentTurn));
  }, [players, flagged, currentTurn]);
  useEffect(() => {
    const player: Players = players.find(
      (player) => player.id === currentTurn,
    )!;
    //if time become 0s stop timer and set who is flagged down
    if (player?.ms < 0) {
      clearInterval(intervalId);
      setFlagged(player.id);
      setPlayers((prev) =>
        prev.map((a) => {
          if (player?.id === a.id) {
            return {
              ...a,
              ms: 0,
            };
          }
          return a;
        }),
      );
    }
    //1s = 1000ms
    //1m = 60s
    //1m = 60_000ms
    /*console.log(dayjs.utc(players[currentTurn=='player1'?0:1].ms).format("H:mm:ss.SSS").slice(0,-1))*/
  }, [players]);

  useEffect(() => {
    if (flagged) {
      setIsPlaying(false);
    }
  }, [flagged]);

  useEffect(() => {
    if (!isPlaying) {
      clearInterval(intervalId);
    } else {
      const resumePlayer = players.find((a) => a.id !== currentTurn)?.id;

      startTimer(resumePlayer);
    }
  }, [isPlaying]);
  return (
    <div className="flex h-full flex-col">
      <Time
        player={players[0]}
        pressClock={pressClock}
        currentTurn={currentTurn}
        flagged={flagged}
        rotatePlayerClock={rotatePlayerClock}
      />
      <Menu
        isPlaying={isPlaying}
        setIsPlaying={setIsPlaying}
        flagged={flagged}
        selectTimeCtr={selectTimeCtr}
        setRotatePlayerClock={setRotatePlayerClock}
        rotatePlayerClock={rotatePlayerClock}
      />
      <Time
        player={players[1]}
        pressClock={pressClock}
        currentTurn={currentTurn}
        flagged={flagged}
        rotatePlayerClock={rotatePlayerClock}
      />
    </div>
  );
}
export default App;
