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
      className="block"
    >
      <label id={`${selectId}-label`} htmlFor={selectId}>
        Choose a position for this song.
      </label>

      <select
        name="positions"
        id={selectId}
        value={position}
        onChange={(e) => setPosition(Number(e.target.value))}
      >
        {options.map((o) => (
          <option key={o} value={o}>
            Song #{o}
          </option>
        ))}
      </select>

      <button
        type="button"
        className="p-1"
        onClick={() => {
          setlistInsert(position - 1, { kind: 'song', songId: songId });
          onDone();
        }}
      >
        Move
      </button>
    </div>
  );
};
export default MoveTileForm;
