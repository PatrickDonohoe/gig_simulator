import { Link } from 'react-router';

import { useLibraryStore } from '@/stores/useLibraryStore';

const buttonClasses =
  'border-text-text-main rounded-md border-2 bg-bg-main/80 px-2 py-1 hover:bg-bg-surface hover:shadow-lg';

const LibraryEmpty = () => {
  const loadDemoLibrary = useLibraryStore((state) => state.loadDemoLibrary);

  return (
    <div
      id="library-empty"
      className="flex flex-col items-center gap-4 text-text-main"
    >
      <h3 className="text-lg font-semibold">
        There are no songs in your library yet. Add your first one, or load a
        demo library to explore the app.
      </h3>

      <div className="flex flex-wrap justify-center gap-4">
        <Link to="add-song" id="add-song" className={buttonClasses}>
          Add Song
        </Link>

        <button
          type="button"
          id="load-demo-library"
          onClick={loadDemoLibrary}
          className={buttonClasses}
        >
          Load Demo Library
        </button>
      </div>
    </div>
  );
};
export default LibraryEmpty;
