import { useLibraryStore } from '@/stores/useLibraryStore';
import LibraryEmpty from '@/features/songs_library/components/library_empty/LibraryEmpty';
import LibraryFilled from '@/features/songs_library/components/library_filled/LibraryFilled';
import Loading from '@/layouts/components/Loading';

/**
 * @returns Searchbar and filters section followed by the empty or filled
 *   library of songs.
 */

const LibraryMainPanel = () => {
  const library = useLibraryStore((state) => state.librarySongs);
  const status = useLibraryStore((state) => state.status);

  return (
    <div
      id="library-main-panel"
      className="flex grow flex-col items-center gap-6"
    >
      {status !== 'ready' ? (
        <Loading />
      ) : library.length > 0 ? (
        <LibraryFilled />
      ) : (
        <LibraryEmpty />
      )}
    </div>
  );
};
export default LibraryMainPanel;
