import { useState } from 'react';

import NoDataFound from '@/components/NoDataFound';
import type { SongType } from '@/types/SongType';
import SidebarShell from '@/layouts/components/SidebarShell';
import { useContainerDrop } from '@/hooks/use_setlist/useDndTile';
import SongLibraryTile from '@/features/create_setlist/components/sidebar/song_library_tile/SongLibraryTile';
import type { UseFieldArrayInsert } from 'react-hook-form';
import type { FormValues } from '@/hooks/use_setlist/useSetlist';
// import SongSearchbar from '@/components/song_searchbar/SongSearchbar';

/**
 * The song library. Shows every library song that isn't already in the setlist
 * (the list is derived upstream). Dropping a setlist song back here removes it
 * from the setlist.
 */

export interface SongLibrarySidebarProps {
  songs: SongType[];
  setlistInsert: UseFieldArrayInsert<FormValues, 'setlist'>;
  setlistLength: number;
}

const SongLibrarySidebar = ({
  songs,
  setlistInsert,
  setlistLength,
}: SongLibrarySidebarProps) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const toggleOpen = () => setIsOpen((prev) => !prev);

  const { ref, isOver } = useContainerDrop(
    { dndType: 'sidebar-container' },
    (drag) => drag.dndType === 'setlist-row' && drag.rowKind === 'song',
  );

  const headerProps = {
    header: 'Library',
    buttonText: 'Add Song +',
    header2: 'Choose a song, and drag it to your setlist.',
    address: 'add-song',
    isOpen,
    toggleOpen,
  };

  /**
   * Songs.length > 0 ? songs list ( filtered songs length > 0 ? results : no
   * results ) : no data found
   */

  /**
   * Sm or larger library wrapper must be visible. mobile should follow
   * open/closed state
   */

  return (
    <SidebarShell headerProps={headerProps} variant="panel">
      <div
        data-cy="library_wrapper"
        ref={ref}
        className={`flex min-h-0 grow flex-wrap sm:flex-nowrap items-center gap-2 p-4 sm:flex-col sm:overflow-y-auto ${isOver ? 'bg-accent' : 'bg-menu'} ${isOpen ? '' : 'hidden sm:flex'}`}
      >
        {songs.length > 0 ? (
          songs.map((song) => (
            <SongLibraryTile
              key={song.id}
              song={song}
              setlistInsert={setlistInsert}
              setlistLength={setlistLength}
            />
          ))
        ) : (
          <NoDataFound text="No songs to place. Add one, or drag a song back here from the setlist." />
        )}
      </div>
    </SidebarShell>
  );
};
export default SongLibrarySidebar;
