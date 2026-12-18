import { useState } from 'react';
import {
  useFloating,
  useDismiss,
  useRole,
  useClick,
  useInteractions,
  useId,
  FloatingFocusManager,
  FloatingOverlay,
  FloatingPortal,
} from '@floating-ui/react';

import Trash from '@icons/trash-can-svgrepo-com.svg?react';
import type { SongType } from '@/types/SongType';
import { useLibraryStore } from '@/stores/useLibraryStore';
import { getSetlistsContainingSong } from '@/utils/setlist_storage/setlistStorage';

interface DialogProps {
  song: SongType;
  /** Overrides the trigger's data-cy when the same song renders twice. */
  triggerDataCy?: string;
  iconClassName?: string;
}

const Dialog = ({
  song,
  triggerDataCy = `delete-button-${song.id}`,
  iconClassName = 'size-8',
}: DialogProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const {
    refs: { setReference, setFloating },
    context,
  } = useFloating({
    open: isOpen,
    onOpenChange: setIsOpen,
  });

  const click = useClick(context);
  const role = useRole(context);
  const dismiss = useDismiss(context, { outsidePressEvent: 'mousedown' });

  const { getFloatingProps, getReferenceProps } = useInteractions([
    click,
    role,
    dismiss,
  ]);

  const deleteSong = useLibraryStore((store) => store.deleteSong);

  const headingId = useId();
  const descriptionId = useId();

  const formatter = new Intl.ListFormat('en', {
      style: 'long',
      type: 'conjunction',
    });
    const setlistsWithSong = getSetlistsContainingSong(song.id).map(
      (s) => s.setlistName,
    );
    const setlistsList = formatter.format(setlistsWithSong);

  const onDelete = () => {
    deleteSong(song.id);
    setIsOpen(false);
  };

  return (
    <>
      <button
        ref={setReference}
        {...getReferenceProps()}
        data-cy={triggerDataCy}
        aria-label={`Delete ${song.title}`}
        type="button"
        className="hover:text-accent"
      >
        <Trash aria-hidden className={iconClassName} />
      </button>
      <FloatingPortal>
        {isOpen && (
          <FloatingOverlay
            className="z-50 grid place-items-center bg-bg-main text-text-main"
            lockScroll
          >
            <FloatingFocusManager context={context}>
              <div
                data-cy="delete-dialog"
                ref={setFloating}
                aria-labelledby={headingId}
                aria-describedby={descriptionId}
                {...getFloatingProps()}
                className="grid gap-4 bg-bg-surface p-4 text-center"
              >
                <h2 id={headingId}>Delete "{song.title}"?</h2>
                {setlistsList.length > 0 && (
                  <div>
                    <h3>Deleting this song will remove it from:</h3>
                    <span>{setlistsList}</span>
                  </div>
                )}
                <p id={descriptionId}>This action cannot be undone.</p>
                <button
                  data-cy="cancel-button"
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="rounded-lg border border-text-main p-2 hover:border-border-bold hover:text-accent"
                >
                  Cancel
                </button>
                <button
                  data-cy="confirm-button"
                  type="button"
                  onClick={onDelete}
                  className="rounded-lg border border-text-main p-2 hover:border-border-bold hover:text-accent"
                >
                  Confirm
                </button>
              </div>
            </FloatingFocusManager>
          </FloatingOverlay>
        )}
      </FloatingPortal>
    </>
  );
};
export default Dialog;
