import {
  timeBreakdown,
  formatDuration,
} from '@/utils/add_time/addTimeDurations';

export interface SetlistHeaderProps {
  setlistDuration: number;
  children: React.ReactNode;
}

const SetlistHeader = ({ setlistDuration, children }: SetlistHeaderProps) => {
  const duration = timeBreakdown(setlistDuration);

  return (
    // <header data-cy="setlist_header" className="flex flex-col bg-bg-main">
    <div
      data-cy="title-container"
      className="@container flex flex-wrap items-center justify-between gap-4 bg-bg-main px-6 py-2 text-sm md:text-base lg:text-lg"
    >
      <div
        data-cy="time_div"
        className="flex max-w-60 items-center justify-center gap-1 rounded-lg bg-primary px-3 py-1.5 font-semibold text-accent"
      >
        <span>Total:</span>

        <span data-cy="setlist_length">
          {formatDuration(duration.hours)}:{formatDuration(duration.minutes)}:
          {formatDuration(duration.seconds)}
        </span>
      </div>

      {children}
    </div>
    // </header>
  );
};
export default SetlistHeader;
