import type { SongType } from '@/types/SongType';
import SongTile from '@/features/songs_library/components/song_tile/SongTile';

interface TileViewProps {
  results: SongType[];
}

const LibraryTileView = ({ results }: TileViewProps) => {
  return (
    <ul id="tile-view" className="flex flex-col items-center gap-4">
      {results.map((tile) => (
        <SongTile key={tile.id} song={tile} />
      ))}
    </ul>
  );
};
export default LibraryTileView;
