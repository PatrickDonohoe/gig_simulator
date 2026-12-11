import { useState } from 'react';
import {
  useFloating,
  useClick,
  useInteractions,
  useDismiss,
  useRole,
  FloatingPortal,
  autoUpdate,
  offset,
  flip,
  shift,
  FloatingFocusManager,
} from '@floating-ui/react';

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

  const {
    refs: { setReference, setFloating },
    floatingStyles,
    context,
  } = useFloating({
    open: isMenuOpen,
    onOpenChange: setIsMenuOpen,
    placement: 'bottom-end',
    strategy: 'fixed',
    middleware: [offset(8), flip(), shift({ padding: 8 })],
    whileElementsMounted: autoUpdate,
  });

  const role = useRole(context, { role: 'dialog' });

  const dismiss = useDismiss(context);

  const click = useClick(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([
    click,
    dismiss,
    role,
  ]);

  const songLength: DurationInput = timeBreakdown(song.duration ?? 0);

  const options: number[] = Array.from(
    { length: setlistLength + 1 },
    (_, i) => i + 1,
  );
  return (
    <article
      ref={ref}
      data-cy="tile"
      data-song-id={`tile-${song.id}`}
      className={`flex max-h-18 max-w-60 min-w-40 shrink-0 cursor-grab items-center justify-between gap-2 overflow-hidden rounded-xl border border-border-bold bg-bg-main p-2 text-text-main sm:w-full ${dragging ? 'opacity-40' : ''}`}
    >
      {/* <div className="flex flex-wrap"> */}
      <div className="grid">
        <span data-cy="song_title" className="max-w-30 truncate pr-2 underline">
          {song.title || 'unknown'}
        </span>
        <span>
          {formatDuration(songLength.minutes)}:
          {formatDuration(songLength.seconds)}
        </span>
      </div>

      {/* Add song to setlist or display setlist menu with options for where to insert the song. */}
      <button
        aria-label={`Add ${song.title} to setlist`}
        className="w-11"
        type='button'
        ref={setReference}
        {...getReferenceProps()}
      >
        <PlusSign
          aria-hidden="true"
          focusable="false"
          className="size-11 hover:text-text-muted"
        />
      </button>

      {/* Menu portal for song placement options */}
      {isMenuOpen && (
        <FloatingPortal>
          <FloatingFocusManager context={context}>
            <div
              className="z-10 bg-menu"
              ref={setFloating}
              {...getFloatingProps()}
              style={floatingStyles}
            >
              <MoveTileForm
                songId={song.id}
                options={options}
                setlistInsert={setlistInsert}
                onDone={() => setIsMenuOpen(false)}
              />
            </div>
          </FloatingFocusManager>
        </FloatingPortal>
      )}
    </article>
  );
};
export default SongLibraryTile;
