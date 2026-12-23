import dayjs from 'dayjs';
import utc from 'dayjs/plugin/utc';

dayjs.extend(utc)
export function FormatTime({ms}:{ms:number}) {
    if (ms < 59_999) {
      return (
        <div className="flex gap-0.5 items-end">
          <span>
            {dayjs.utc(ms).format('m:ss')}
          </span>
          <span className="text-[2.9rem] mb-[1rem]">
            .{dayjs.utc(ms).format('SSS').slice(0, -2)}
          </span>
        </div>
      )
    }
    if (ms < 3_600_000) {
      return (
        <div className="flex items-end">
          <span>
            {dayjs.utc(ms).format('m:ss')}
          </span>
        </div>
      )
    }
    return (
      <div className="flex items-end text-8xl">
        <span>
          {dayjs.utc(ms).format('H:mm:ss')}
        </span>
      </div>
    )
  
}