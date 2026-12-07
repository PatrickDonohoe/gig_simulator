import { ErrorMessage } from '@hookform/error-message';
import { useFormContext, useFormState, useWatch } from 'react-hook-form';

import type { FormValues } from '@/hooks/use_setlist/useSetlist';
import SetlistTotal from '@/components/SetlistTotal';

interface SetlistHeaderProps {
  setlistDuration: number;
  editingTitle: boolean;
  handleEdit: () => void;
  submitLabel?: string;
  children?: React.ReactNode;
}

const SetlistHeader = ({
  setlistDuration,
  editingTitle,
  handleEdit,
  submitLabel,
  children,
}: SetlistHeaderProps) => {
  const { register, control } = useFormContext<FormValues>();
  const { isDirty, errors } = useFormState();
  const setlistName = useWatch({ control, name: 'setlistName' });

  
  const editing = editingTitle || !!errors.setlistName;

  return (
    <header
      data-cy="setlist_header"
      className="flex flex-col gap-2 bg-bg-main px-4 py-2"
    >
      {/* Row 1: title + total */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-2">
          {editing ? (
            <input
              data-cy="title-edit"
              autoFocus
              className="min-w-0 flex-1 rounded-xl border border-border-bold p-2 text-text-main placeholder:text-text-muted"
              placeholder="New Setlist #1"
              {...register('setlistName')}
            />
          ) : (
            <h2 data-cy="title" className="truncate min-w-0 font-semibold text-text-main">
              {setlistName}
            </h2>
          )}
          <button
            data-cy="edit-button"
            type="button"
            aria-label={editing ? 'Done editing title' : 'Edit title'}
            onClick={handleEdit}
            className="size-8 shrink-0 text-text-main"
          >
            {editing ? '✓' : '✎'}
          </button>
        </div>
        <SetlistTotal seconds={setlistDuration} className="shrink-0" />
      </div>

      <ErrorMessage
        as="span"
        data-cy="error"
        name="setlistName"
        errors={errors}
        className="text-center text-red-500"
      />

      {/* Row 2: actions */}
      <div className="flex items-center justify-end gap-2">
        {children}
        <button
          data-cy="submit"
          type="submit"
          className="max-w-40 rounded-lg border-2 border-accent bg-primary p-1 text-center font-semibold text-accent disabled:border-menu disabled:bg-menu disabled:text-gray-500"
          disabled={!isDirty}
        >
          {submitLabel ?? '+ Save Setlist'}
        </button>
      </div>
    </header>
  );
};
export default SetlistHeader;
