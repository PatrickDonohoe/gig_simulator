import SetlistHeader from '@/components/setlist/SetlistHeader';
import SetlistSongList, {
  type SongListProps,
} from '@/components/setlist/SetlistSongList';
import HeaderFilters from '@/components/filters/HeaderFilters';

/**
 * Area where dropped song tiles go. Tiles will be separated by transition times
 * and notes.
 *
 * The interface here destructures the passed {...setlist}.
 */

export interface SetlistProps extends SongListProps {
  tiles: SongListProps['tiles'];
  commonTileProps: SongListProps['commonTileProps'];
  setlistDuration: number;
  editingTitle?: boolean;
  handleEdit?: () => void;
  headerActions: React.ReactNode;
  submitLabel?: string;
}

const Setlist = ({
  tiles,
  commonTileProps,
  setlistDuration,
  setlistInsert,
  editingTitle,
  handleEdit,
  headerActions,
  submitLabel,
}: SetlistProps) => {

  return (
    <section
      id="setlist"
      data-cy="setlist-shell"
      className="mx-2 mb-2 flex min-h-0 max-w-140 grow flex-col bg-bg-main"
    >
      <SetlistHeader
        setlistDuration={setlistDuration}
        editingTitle={editingTitle}
        handleEdit={handleEdit}
        submitLabel={submitLabel}
      >
        {headerActions}
      </SetlistHeader>

      <HeaderFilters />

      <SetlistSongList
        tiles={tiles}
        commonTileProps={commonTileProps}
        setlistInsert={setlistInsert}
      />
    </section>
  );
};
export default Setlist;
