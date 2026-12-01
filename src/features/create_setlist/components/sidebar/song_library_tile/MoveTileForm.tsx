import { useId, useState } from 'react';

import type { FormValues } from '@/hooks/use_setlist/useSetlist';
import type { UseFieldArrayInsert } from 'react-hook-form';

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
      className="text-text-main px-2 py-1 border-2 border-border-bold rounded-md"
    >
      <label id={`${selectId}-label`} htmlFor={selectId}>
        Choose a position for this song.
      </label>

      <div className="pt-1 flex justify-between">
        <select
          name="positions"
          id={selectId}
          value={position}
          onChange={(e) => setPosition(Number(e.target.value))}
          className='bg-bg-surface w-28 hover:cursor-pointer py-1'
        >
          {options.map((o) => (
            <option key={o} value={o}>
              Song #{o}
            </option>
          ))}
        </select>
        <button
          type="button"
          className="p-1 border border-border-bold rounded-md bg-bg-main hover:text-accent"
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
