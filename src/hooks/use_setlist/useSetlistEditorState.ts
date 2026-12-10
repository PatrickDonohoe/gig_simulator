import useSetlist, { type FormValues } from '@/hooks/use_setlist/useSetlist';
import type { CommonTileProps } from '@/types/CommonTileProps';
import type { SetlistProps } from '@/components/setlist/Setlist';
import type { SongLibrarySidebarProps } from '@/features/create_setlist/components/sidebar/SongLibrarySidebar';
import { notifySuccess } from '@/utils/Toast';

/**
 * @param onSubmit Submit handler (create form, or edit form bound to an id)
 * @param defaultValues Blank form for create setlist and current setlist values
 *   for edit setlist.
 * @param resetData True for create setlist to return to blank form and false
 *   for review to keep updated setlist values.
 * @returns Consolidated props for the setlist editor tree
 * @summary Combines the library song state with useSongForm and useSetlist.
 */

const useSetlistEditorState = (
  onSubmit: (data: FormValues) => void,
  defaultValues: FormValues,
  resetData: boolean = true,
) => {
  const {
    getSongData,
    sidebarSongs,
    setlistArr,
    handleSubmit,
    reset,
    setlistInsert,
    setlistMove,
    setlistRemove,
    setlistDuration,
    methods,
  } = useSetlist(defaultValues);

  const handleSubmitAndReset = handleSubmit((data) => {
    onSubmit(data);
    notifySuccess(
      'Setlist Saved',
      'Setlist changes have been successfully saved.',
    );
    reset(resetData ? undefined : data);
  });

  const setlistSongLength: number = setlistArr.filter(
    (item) => item.kind === 'song',
  ).length;

  const commonTileProps: Pick<CommonTileProps, 'getSongData'> = {
    getSongData,
  };

  const sidebar: SongLibrarySidebarProps = {
    songs: sidebarSongs,
    setlistInsert,
    setlistLength: setlistSongLength,
  };

  const setlist: Omit<
    SetlistProps,
    'headerActions' | 'editingTitle' | 'handleEdit'
  > = {
    tiles: setlistArr,
    commonTileProps: {
      ...commonTileProps,
      onClick: handleSubmitAndReset,
      onMove: setlistMove,
      onRemove: setlistRemove,
    },
    setlistDuration,
    setlistInsert,
  };

  return {
    sidebar,
    setlist,
    methods,
  };
};

export default useSetlistEditorState;
