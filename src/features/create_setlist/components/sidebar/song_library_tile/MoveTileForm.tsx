import { useId, useState } from 'react';
import type { UseFieldArrayInsert } from 'react-hook-form';

import type { FormValues } from '@/hooks/use_setlist/useSetlist';


interface MoveTileFormProps {
  songId: string;
  options: number[];
  setlistInsert: UseFieldArrayInsert<FormValues, 'setlist'>;
  onDone: () => void;
}

const MoveTileForm = ({
  songId,
  options,
  setlistInsert,
  onDone,
}: MoveTileFormProps) => {
  const selectId = useId();
  const [position, setPosition] = useState(options.at(-1) ?? 1);

  return (
    <div
      id={`move-tile-${songId}`}
      role="group"
      aria-labelledby={`${selectId}-label`}
      className="rounded-md border-2 border-border-bold px-2 py-1 text-text-main"
    >
      <label id={`${selectId}-label`} htmlFor={selectId}>
        Choose a position for this song.
      </label>

      <div className="flex justify-between pt-1">
        <select
          name="positions"
          id={selectId}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className="w-28 bg-bg-surface py-1 hover:cursor-pointer"
        >
          {options.map((o) => (
            <option key={o} value={o}>
              Song #{o}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="rounded-md border border-border-bold bg-bg-main p-1 hover:text-accent"
          onClick={() => {
            setlistInsert(position - 1, { kind: 'song', songId: songId });
            onDone();
          }}
        >
          Move
        </button>
      </div>
    </div>
  );
};
export default MoveTileForm;
