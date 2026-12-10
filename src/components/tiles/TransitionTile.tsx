import { useState } from 'react';
import { useWatch, useFormContext } from 'react-hook-form';

import type { TransitionTileProps } from '@/features/create_setlist/types/TileProps';
import TileShell from '@/components/tiles/TileShell';
import NumberInput from '@/components/NumberInput';
import { useSetlistRowTile } from '@/hooks/use_setlist/useDndTile';
import Chevron from '@icons/chevron-up-svgrepo-com.svg?react';
import Pencil from '@icons/edit-3-svgrepo-com.svg?react';
import TrashCan from '@icons/trash-can-svgrepo-com.svg?react';
import { durationToDisplay } from '@/utils/add_time/addTimeDurations';
import type { FormValues } from '@/hooks/use_setlist/useSetlist';

const TransitionTile = ({
  field,
  index,
  commonTileProps,
}: TransitionTileProps) => {
  const [open, setOpen] = useState(false);
  const { ref, dragging, closestEdge } = useSetlistRowTile<HTMLElement>({
    rowId: field.id,
    index,
    rowKind: 'transition',
  });
  const { register, control, getValues, setValue } =
    useFormContext<FormValues>();
  const { onRemove } = commonTileProps;

  // Reading the live form value so the summary updates after editing
  const notes = useWatch({ control, name: `setlist.${index}.notes` });
  const time = useWatch({ control, name: `setlist.${index}.transitionTime` });

  return (
    <div id={`transition-tile-${index}`}>
      <TileShell
        label="Transition"
        id={field.transitionId}
        dragRef={ref}
        dragging={dragging}
        closestEdge={closestEdge}
        actions={
          <>
            <button
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
            >
              {open ? (
                <Chevron className="size-10 sm:size-6" />
              ) : (
                <Pencil className="size-10 sm:size-6" />
              )}
            </button>
            <button
              type="button"
              onClick={() => onRemove(index)}
              aria-label="Remove from setlist"
            >
              <TrashCan className="size-10 sm:size-6" />
            </button>
          </>
        }
      >
        {open ? (
          <>
            <textarea
              id={field.id}
              autoFocus
              rows={3}
              {...register(`setlist.${index}.notes`)}
            />
            <NumberInput
              title="Enter Minutes"
              cy_id={`minutes-tran-${index}`}
              id="minutes"
              defaultValue={field.transitionTime.minutes}
              index={index}
              register={register}
              getValues={getValues}
              setValue={setValue}
              control={control}
            />
            <NumberInput
              title="Enter Seconds"
              cy_id={`seconds-tran-${index}`}
              id="seconds"
              defaultValue={field.transitionTime.seconds}
              index={index}
              register={register}
              getValues={getValues}
              setValue={setValue}
              control={control}
            />
          </>
        ) : (
          <button
            id={`open-notes-button-${index}`}
            type="button"
            onClick={() => setOpen(true)}
            className="text-left"
          >
            <p
              data-cy={`transition-notes-${field.transitionId}`}
              className="mb-1"
            >
              {notes || <span className="text-text-muted">Add notes...</span>}
            </p>
            <p>
              <strong>Transition:</strong> {durationToDisplay(time)}
            </p>
          </button>
        )}
      </TileShell>
    </div>
  );
};
export default TransitionTile;
