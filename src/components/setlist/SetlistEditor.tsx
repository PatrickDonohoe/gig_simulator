import { useState } from 'react';

import Setlist from '@/components/setlist/Setlist';
import type { SongLibrarySidebarProps } from '@/features/create_setlist/components/sidebar/SongLibrarySidebar';
import type { SetlistProps } from '@/components/setlist/Setlist';
import FiltersProvider from '@/context/filters/FiltersProvider';

import JointSidebars from '@/layouts/components/JointSidebars';

// Contains the song library sidebar and the setlist form. Drag and drop is
// wired per-element with pragmatic-drag-and-drop; the single monitor lives in
// useSetlist, so there's no provider to mount here.
export interface SetlistEditorProps {
  sidebar: SongLibrarySidebarProps;
  setlist: Omit<SetlistProps, 'headerActions' | 'editingTitle' | 'handleEdit'>;
  collapsibleLibrary?: boolean; // review: true, create: false
  initialLibraryOpen?: boolean;
  headerActions?: React.ReactNode; // e.g. a Perform link
  toggleTitleEdit?: boolean; // review: true, create: false (always an input)
}

/**
 * @param sidebar Is an array of song data.
 * @param setlist Is a collection of setlist data, form data, and use-specific
 *   presentational data
 * @param collapsibleLibrary Represents a song library sidebar that can be
 *   collapsed and expanded if true (for the review page) and can't be collapsed
 *   when false. This always visible state is for the create setlist page.
 * @param initialLibraryOpen States, if present, whether the song library
 *   sidebar is open when the page loads. If this instatiation of SetlistEditor
 *   is being used on create setlist, it defaults to true. If it is used on the
 *   review setlist page, it will be set to true if there are no songs in the
 *   setlist and false if there are.
 * @param headerActions Provides a slot for inserting a link to the performance
 *   mode of that setlist. This will only be provided on the review setlist
 *   page.
 * @param toggleTitleEdit When true (review page), the setlist name is shown
 *   as text with an edit button that swaps in an input. When false (create
 *   page), the name is always an input and there is no edit button.
 * @returns
 */

const SetlistEditor = ({
  sidebar,
  setlist,
  headerActions,
  collapsibleLibrary = false,
  initialLibraryOpen = true,
  toggleTitleEdit = false,
}: SetlistEditorProps) => {
  const [libraryOpen, setLibraryOpen] = useState(initialLibraryOpen);

  // Only used when toggleTitleEdit is on. Saved setlists always have a name
  // (the schema requires one), so the title starts in display mode.
  const [editingTitle, setEditingTitle] = useState(false);
  const handleEdit = () => setEditingTitle((e) => !e);

  // Pass the event through so handleSubmit can preventDefault; without it
  // the browser does a native submit and reloads the page.
  const submitEdit = (e: React.BaseSyntheticEvent) => {
    void setlist.commonTileProps.onClick(e);
    setEditingTitle(false);
  };

  return (
      <form
        data-cy="setlist-form"
        onSubmit={submitEdit}
        className="flex w-full grow flex-col sm:grow-0 sm:flex-row"
      >
        <FiltersProvider>
          <JointSidebars
            sidebar={sidebar}
            collapsibleLibrary={collapsibleLibrary}
            libraryOpen={libraryOpen}
          />
          <Setlist
            {...setlist}
            editingTitle={toggleTitleEdit ? editingTitle : undefined}
            handleEdit={toggleTitleEdit ? handleEdit : undefined}
            headerActions={
              <>
                {collapsibleLibrary && (
                  // If the button is on a page with a collapsibleLibrary (review setlist page), it will be visible.
                  <button
                    type="button"
                    className="flex max-w-40 flex-row items-center justify-center gap-2 rounded-lg border border-border-bold bg-primary/80 p-1 font-semibold text-accent lg:text-lg"
                    onClick={() => setLibraryOpen((o) => !o)}
                  >
                    {libraryOpen ? 'Hide library' : 'Add songs'}
                  </button>
                )}
                {headerActions}
              </>
            }
          />
        </FiltersProvider>
      </form>
  );
};
export default SetlistEditor;
