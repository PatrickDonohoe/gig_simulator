import { useMemo } from 'react';
import { Outlet } from 'react-router';
import { FormProvider } from 'react-hook-form';

import { submitSetlist } from '@/features/create_setlist/services/submitFuncs';
import SetlistEditor from '@/components/setlist/SetlistEditor';
import useSetlistEditorState from '@/hooks/use_setlist/useSetlistEditorState';
import { emptySetlistFormValues } from '@/utils/build_form_values/buildSetlistFormValues';
import { useLibraryStore } from '@/stores/useLibraryStore';

const CreateSetlistPage = () => {
  const librarySongs = useLibraryStore((state) => state.librarySongs);

  const defaultValues = useMemo(
    () => emptySetlistFormValues(librarySongs),
    [librarySongs],
  );

  const { sidebar, setlist, methods } = useSetlistEditorState(
    submitSetlist,
    defaultValues,
  );
  return (
    <div data-cy="page" className="flex min-h-0 flex-1">
      <FormProvider {...methods}>
        <SetlistEditor sidebar={sidebar} setlist={setlist} />
      </FormProvider>

      <Outlet />
    </div>
  );
};

export default CreateSetlistPage;
