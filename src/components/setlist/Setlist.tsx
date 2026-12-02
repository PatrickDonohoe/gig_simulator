import type { FieldErrors } from 'react-hook-form';
import { ErrorMessage } from '@hookform/error-message';

import type { FormValues } from '../../hooks/use_setlist/useSetlist';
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
  errors: FieldErrors<FormValues>;
  isDirty: boolean;
  headerActions?: React.ReactNode;
  submitLabel?: string;
}

const Setlist = ({
  tiles,
  commonTileProps,
  setlistDuration,
  errors,
  isDirty,
  setlistInsert,
  headerActions,
  submitLabel,
}: SetlistProps) => {
  const { register } = commonTileProps;

  return (
    <section
      id="setlist"
      data-cy="setlist-shell"
      className="flex min-h-0 grow max-w-140 flex-col bg-bg-main mb-2 overflow-y-auto ml-2  mr-2"
    >
      <SetlistHeader setlistDuration={setlistDuration}>
        <input
          data-cy="title"
          type="text"
          className="order-3 grow rounded-xl border border-border-bold bg-bg-main p-2 text-text-main placeholder:text-text-muted @md:order-2 @md:min-w-24 @md:basis-0"
          placeholder="New Setlist #1"
          {...register('setlistName')}
        />

        {headerActions}

        <button
          data-cy="submit"
          type="submit"
          className="order-2 max-w-40 text-center rounded-lg border-2 border-accent bg-primary p-1 font-semibold text-accent disabled:border-menu disabled:bg-menu disabled:text-gray-500 @md:order-3"
          disabled={!isDirty}
        >
          {submitLabel ?? '+ Save Setlist'}
        </button>
      </SetlistHeader>

      <ErrorMessage
        as="span"
        data-cy="error"
        name="setlistName"
        errors={errors}
        className="text-red-500 text-center"
      />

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
