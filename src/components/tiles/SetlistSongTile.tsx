import { useState } from 'react';
import { Link } from 'react-router';
import {
  useFloating,
  useInteractions,
  useHover,
  useClick,
  useDismiss,
  safePolygon,
  useTransitionStyles,
} from '@floating-ui/react';

import EditMenu from '@icons/three-dots-vertical-svgrepo-com.svg?react';
import TrashCan from '@icons/trash-can-svgrepo-com.svg?react';
import Pencil from '@icons/edit-3-svgrepo-com.svg?react';
import TileShell from '@/components/tiles/TileShell';
import type { SongTileProps } from '@/features/create_setlist/types/TileProps';
import { useSetlistRowTile } from '@/hooks/use_setlist/useDndTile';
import SongDetails from '@/components/tiles/SongDetails';

const SetlistSongTile = ({
  field,
  index,
  commonTileProps,
  editable = true,
}: SongTileProps) => {
  const [menuOpen, setMenuOpen] = useState(false);

  const {
    refs: { setReference, setFloating },
    floatingStyles,
    context,
  } = useFloating({
    open: menuOpen,
    onOpenChange: setMenuOpen,
    placement: 'left',
  });

  // safePolygon keeps the menu open while the pointer moves from the button onto it
  const hover = useHover(context, { delay: 300, handleClose: safePolygon() });
  const click = useClick(context, { ignoreMouse: true });
  const dismiss = useDismiss(context);

  const { getReferenceProps, getFloatingProps } = useInteractions([
    hover,
    click,
    dismiss,
  ]);

  const { isMounted, styles } = useTransitionStyles(context, {
    duration: 200,
    initial: { opacity: 0, transform: 'translateX(100%)' },
    open: { opacity: 1, transform: 'translateX(0)' },
  });

  const { ref, dragging, closestEdge } = useSetlistRowTile({
    rowId: field.id,
    index,
    rowKind: 'song',
    disabled: !editable,
  });

  const { getSongData, onRemove } = commonTileProps;
  const song = getSongData(field.songId) ?? {
    id: field.songId,
    title: 'unknown',
    artists: '',
    key: '',
    mode: 'not found',
    tempo: 0,
    duration: 0,
  };

  return (
    <div id={`setlist-tile-${field.id}`}>
      <TileShell
        label="Song"
        id={song.id}
        dragRef={editable ? ref : undefined}
        dragging={dragging}
        closestEdge={closestEdge}
        actions={
          editable && (
            <>
              <button
                type="button"
                aria-label="Song actions"
                ref={setReference}
                {...getReferenceProps()}
                className="text-text-main"
              >
                <EditMenu aria-hidden className="size-11 text-text-main hover:text-text-muted sm:size-6" />
              </button>
              {isMounted && (
                <div
                  ref={setFloating}
                  {...getFloatingProps()}
                  style={floatingStyles}
                  className="overflow-hidden"
                >
                  <div style={styles} className="flex items-center gap-2">
                    <Link
                      id={`edit-button-${song.id}`}
                      to={`edit-song/${field.songId}`}
                      aria-label="Edit song"
                    >
                      <Pencil aria-hidden className="size-11 text-text-main hover:text-text-muted sm:size-6" />
                    </Link>

                    <button
                      type="button"
                      onClick={() => onRemove(index)}
                      aria-label="Remove from setlist"
                    >
                      <TrashCan aria-hidden className="size-11 text-text-main hover:text-text-muted sm:size-6" />
                    </button>
                  </div>
                </div>
              )}
            </>
          )
        }
      >
        <SongDetails song={song} />
      </TileShell>
    </div>
  );
};
export default SetlistSongTile;
