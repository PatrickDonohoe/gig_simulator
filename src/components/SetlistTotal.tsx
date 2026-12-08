import { secToDisplay } from "@/utils/add_time/addTimeDurations"

interface SetlistTotalProps {
  seconds: number;
  className: string;
}

const SetlistTotal = ({ seconds, className }: SetlistTotalProps) => {
  const displayTime: string = secToDisplay(seconds);

  return (
    <div
        data-cy="time_div"
        className={`flex basis-1/3 items-center justify-between gap-1 rounded-lg bg-primary px-3 py-1.5 font-semibold text-accent ${className}`}
      >
        <span>Total Time:</span>

        <span data-cy="setlist_length">{displayTime}</span>
      </div>
  )
}
export default SetlistTotal