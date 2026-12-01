import { useLocation } from 'react-router';
import type { FieldArrayWithId, UseFieldArrayInsert } from 'react-hook-form';

import SetlistSongTile from '@/components/tiles/SetlistSongTile';
import type { FormValues } from '../../hooks/use_setlist/useSetlist';
import type { CommonTileProps } from '../../features/create_setlist/types/CommonTileProps';
import TransitionTile from '@/components/tiles/TransitionTile';
import AddTransition from '@/components/AddTransition';
import { useContainerDrop } from '@/hooks/use_setlist/useDndTile';

export interface SongListProps {
  tiles: FieldArrayWithId<FormValues, 'setlist'>[];
  commonTileProps: CommonTileProps; // submit function passed also;
  setlistInsert: UseFieldArrayInsert<FormValues, 'setlist'>;
}

const SetlistSongList = ({
  tiles,
  commonTileProps,
  setlistInsert,
}: SongListProps) => {
  const { ref, isOver } = useContainerDrop(
    { dndType: 'setlist-container' },
    () => true,
  );

  const location = useLocation();
  const isCreateSetlistPage = location.pathname === '/dash/create';

  return (
    <div
      id="setlist-songlist"
      data-cy="setlist-songlist"
      ref={ref}
      className={`mx-6 flex flex-1 flex-col items-center overflow-y-auto border border-border-subtle p-4 ${isOver ? 'bg-golden_apricot/70' : 'bg-bg-surface'}`}
    >
      {tiles.length > 0 ? (
        <ul className="flex w-full flex-col items-center gap-4" data-cy="list">
          {tiles.map((t, index) => {
            if (t.kind === 'transition') {
              return (
                <TransitionTile
                  key={t.id}
                  field={t}
                  commonTileProps={commonTileProps}
                  index={index}
                />
              );
            }

            // A transition represents the gap after this song. Only offer to add
            // one when the next row isn't already a transition (end of list
            // counts as "no transition there").
            const nextIsTransition = tiles[index + 1]?.kind === 'transition';

            return (
              <div key={t.id} className="flex flex-col items-center gap-4">
                <SetlistSongTile
                  field={t}
                  commonTileProps={commonTileProps}
                  index={index}
                />
                {!nextIsTransition && (
                  <AddTransition
                    dataCy={`add-transition-${index}`}
                    onClick={() =>
                      setlistInsert(index + 1, {
                        kind: 'transition',
                        transitionId: crypto.randomUUID(),
                        transitionTime: { hours: 0, minutes: 0, seconds: 0 },
                      })
                    }
                  />
                )}
              </div>
            );
          })}
        </ul>
      ) : tiles.length === 0 && isCreateSetlistPage ? (
        <div
          data-cy="setlist-fallback"
          className="flex flex-1 flex-col items-center justify-center"
        >
          <h2
            data-cy="fallback-title"
            className="flex h-full items-center text-center text-lg font-semibold text-text-main"
          >
            Drag or select songs with the plus button to add songs from your library to make a setlist.
          </h2>
        </div>
      ) : (
        <>tiles length: {tiles.length}</>
      )}
    </div>
  );
};
export default SetlistSongList;
