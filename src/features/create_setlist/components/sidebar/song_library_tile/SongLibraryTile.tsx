import { useState } from 'react';
import { createPortal } from 'react-dom';

import type { SongType } from '@/types/SongType';
import {
  timeBreakdown,
  formatDuration,
} from '@/utils/add_time/addTimeDurations';
import type { DurationInput } from '@/types/DurationInput';
import { useLibraryTile } from '@/hooks/use_setlist/useDndTile';
import PlusSign from '@icons/add-square-svgrepo-com.svg?react';
import type { UseFieldArrayInsert } from 'react-hook-form';
import type { FormValues } from '@/hooks/use_setlist/useSetlist';
import MoveTileForm from '@/features/create_setlist/components/sidebar/song_library_tile/MoveTileForm';

export interface SongLibraryTileProps {
  song: SongType;
  setlistInsert: UseFieldArrayInsert<FormValues, 'setlist'>;
  setlistLength: number;
}

const SongLibraryTile = ({
  song,
  setlistInsert,
  setlistLength,
}: SongLibraryTileProps) => {
  const [isMenuOpen, setIsMenuOpen] = useState<boolean>(false);
  const { ref, dragging } = useLibraryTile<HTMLElement>(song.id);

  const songLength: DurationInput = timeBreakdown(song.duration ?? 0);

  const options: number[] = Array.from(
    { length: setlistLength },
    (_, i) => i + 1,
  );

  return (
    <article
      ref={ref}
      data-cy="tile"
      data-song-id={`tile-${song.id}`}
      className={`flex max-h-18 w-full cursor-grab justify-between items-center overflow-hidden rounded-xl border border-border-bold bg-bg-main p-2 text-text-main ${dragging ? 'opacity-40' : ''}`}
    >
      <div className="">
        <span data-cy="song_title" className="truncate underline pr-2">
          {song.title || 'unknown'}
        </span>
        <span>
          {formatDuration(songLength.minutes)}:
          {formatDuration(songLength.seconds)}
        </span>
      </div>

      {/* Add song to setlist or display setlist menu with options for where to insert the song. */}
      <button aria-label="Add to setlist" onClick={() => setIsMenuOpen(true)} className='w-11'>
        <PlusSign aria-hidden="true" focusable="false" className="size-11" />
      </button>

      {/* Menu portal for song placement options */}
      {isMenuOpen &&
        createPortal(
          <MoveTileForm
            songId={song.id}
            options={options}
            setlistInsert={setlistInsert}
            onDone={() => setIsMenuOpen(false)}
          />,
          document.body,
        )}
    </article>
  );
};
export default SongLibraryTile;
