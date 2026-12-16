import { Link } from 'react-router';

import Pencil from '@icons/edit-3-svgrepo-com.svg?react';
import type { SongType } from '@/types/SongType';
import type { SortType } from '@/features/songs_library/hooks/sorting/useSort';
import ColumnHeader from '@/features/songs_library/components/library_view/list_view/ColumnHeader';
import Dialog from '@/features/songs_library/components/song_tile/Dialog';
import { headerKeys } from '@/features/songs_library/constants/headerKeys';
import { secToDisplay } from '@/utils/add_time/addTimeDurations';

interface ListViewProps {
  results: SongType[];
  sortDir: SortType['dir'];
  sortKey: SortType['key'];
  toggleSort: (nk: SortType['key']) => void;
}

const LibraryListView = ({
  results,
  sortDir,
  sortKey,
  toggleSort,
}: ListViewProps) => {
  return (
    <div id="list-view" className="flex flex-col gap-16">
      <table
        id="list-table"
        className="w-full overflow-y-auto border-2 border-text-main"
      >
        <thead className="border-b-2 border-text-main">
          <tr
            id="header-row"
            className="divide-x-2 divide-text-main bg-bg-main"
          >
            {/* map of column header buttons for sorting */}
            {headerKeys.map((header) => (
              <ColumnHeader
                key={header}
                headerKey={header}
                sortDir={sortDir}
                isSortKey={sortKey === header}
                onClick={() => toggleSort(header)}
              />
            ))}

            <th className="sr-only">Actions</th>
          </tr>
        </thead>

        <tbody className="divide-y-2 divide-text-main">
          {results.map((song) => (
            <tr
              key={song.id}
              id={song.id}
              className="divide-x-2 divide-text-main bg-bg-main"
            >
              <td className="px-2 py-1">{song.title}</td>
              <td className="px-2 py-1">{song.artists}</td>
              <td className="px-2 py-1">
                {song.key} {song.mode}
              </td>
              <td className="px-2 py-1">{song.tempo} bpm</td>
              <td className="px-2 py-1">{secToDisplay(song.duration)}</td>
              <td className="px-2 py-1">
                <div className="flex items-center justify-center gap-2">
                  {/* Row ids differ from the tile's: on /list both views render. */}
                  <Link
                    to={`edit-song/${song.id}`}
                    id={`row-edit-${song.id}`}
                    aria-label={`Edit ${song.title}`}
                    className="hover:text-accent"
                  >
                    <Pencil aria-hidden className="size-6" />
                  </Link>
                  <Dialog
                    song={song}
                    triggerDataCy={`row-delete-button-${song.id}`}
                    iconClassName="size-6"
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
export default LibraryListView;
