import { useLibraryStore } from '@/stores/useLibraryStore';

const NoDataFound = ({ text }: { text: string }) => {
  const loadDemoLibrary = useLibraryStore((store) => store.loadDemoLibrary);

  return (
    <div
      data-cy="no_data_found"
      className="flex h-full flex-col items-center gap-4 text-text-main"
    >
      <p className="text-center">{text}</p>

      <button
        type="button"
        id="load-demo-library"
        onClick={loadDemoLibrary}
        className="rounded-md border-2 border-text-main bg-bg-main/80 px-2 py-1 hover:bg-bg-surface hover:shadow-lg"
      >
        Load Demo Library
      </button>
    </div>
  );
};
export default NoDataFound;
