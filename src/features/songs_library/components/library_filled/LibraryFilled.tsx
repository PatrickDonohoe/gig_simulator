import { Link, useParams } from 'react-router';
import { useEffect } from 'react';

import type { LibraryView } from '@/features/songs_library/constants/libraryViews';
import useSort from '@/features/songs_library/hooks/sorting/useSort';
import LibraryListView from '@/features/songs_library/components/library_view/list_view/LibraryListView';
import LibraryTileView from '@/features/songs_library/components/library_view/tile_view/LibraryTileView';
import NoResults from '@/features/songs_library/components/no_results/NoResults';
import List from '@icons/list-svgrepo-com.svg?react';
import Tile from '@icons/tile-svgrepo-com.svg?react';
import { paths } from '@/routes/paths';

/**
 * @returns Library search/filter results or "no resutls" component if none are
 *   found.
 */

const LibraryFilled = () => {
  const { sortDir, sortKey, sorted, toggleSort, resetSort } = useSort();

  const { view } = useParams<{ view: LibraryView }>();

  useEffect(() => {
    resetSort();
  }, [view, resetSort]);

  return (
    <div
      id="library-filled"
      className="flex grow w-full max-w-4xl flex-col gap-4 bg-bg-main text-text-main"
    >
      <div
        id="library-filled-body"
        className="flex w-full grow flex-col divide-border-bold border-border-bold p-4 shadow-2xl dark:shadow-gray-600"
      >
        <header
          id="body-header"
          className="flex w-full items-center justify-between p-1 pb-4"
        >
          <div
            id="view-switching-buttons"
            className="flex overflow-hidden rounded-md border-2 border-border-bold bg-bg-main text-text-main shadow-xl"
          >
            <Link
              id="tile-link"
              to={`${paths.library}/tile`}
              className={`relative z-10 flex items-center bg-bg-main px-2 max-sm:text-accent ${view === 'tile' ? 'text-accent' : 'text-text-main'} hover:bg-bg-surface`}
            >
              <Tile className="size-8" />
            </Link>

            {/* Collapses to 0 width on mobile so the group shrinks around the
                tile button, then expands at sm while the button slides out. */}
            <div className="max-w-0 overflow-hidden transition-[max-width] duration-300 ease-in-out motion-reduce:transition-none sm:max-w-20">
              <Link
                id="list-link"
                to={`${paths.library}/list`}
                className={`invisible flex h-full -translate-x-full border-l-2 border-border-bold px-2 opacity-0 transition-all duration-300 ease-in-out motion-reduce:transition-none sm:visible sm:translate-x-0 sm:opacity-100 ${view === 'list' ? 'text-accent' : 'text-text-main'} hover:bg-bg-surface`}
              >
                <List className="size-8" />
              </Link>
            </div>
          </div>

          <h3 className="text-center text-xl font-semibold text-shadow-lg">
            Songs
          </h3>

          <Link
            to="add-song"
            id="add-song-header"
            className="rounded-md border-2 border-text-main bg-bg-main/80 px-2 py-1 hover:bg-bg-surface hover:shadow-lg"
          >
            Add Song
          </Link>
        </header>

        <div id="library-filled-view-container" className=" bg-accent p-4">
          {view === 'tile' ? (
            <LibraryTileView results={sorted} />
          ) : view === 'list' ? (
            <>
              <div className="block md:hidden">
                <LibraryTileView results={sorted} />
              </div>
              <div className="hidden md:block">
                <LibraryListView
                  results={sorted}
                  sortDir={sortDir}
                  sortKey={sortKey}
                  toggleSort={toggleSort}
                />
              </div>
            </>
          ) : (
            <NoResults />
          )}
        </div>
      </div>
    </div>
  );
};
export default LibraryFilled;
