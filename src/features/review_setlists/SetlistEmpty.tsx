import EmptyList from '@icons/document-text-svgrepo-com.svg?react';

const SetlistEmpty = () => {
  return (
    <section
      data-cy="setlist-empty"
      className="flex min-h-0 grow flex-col gap-8"
    >
      <div
        id="setlist"
        data-cy="setlist-shell"
        className="flex min-h-0 w-full flex-6 flex-col gap-2 bg-bg-main"
      >
        <header
          data-cy="empty"
          className="flex min-h-0 flex-1 flex-col items-center gap-4"
        >
          {/* <div className="flex items-center justify-center bg-primary/90 h-22"> */}
          <h1 className="flex items-center justify-center p-4 text-center text-2xl text-text-main text-shadow-gray-700 text-shadow-md dark:text-shadow-bg-main">
            No setlist selected
          </h1>
          {/* </div> */}

          {/* <div
            data-cy="svg-container"
            className="flex min-h-0 flex-1 flex-col items-center justify-center"
          > */}
          <h2 className="text-xl font-semibold text-text-main">
            Choose a setlist from the left to continue.
          </h2>

          <EmptyList className="size-80 text-primary" />
          {/* </div> */}
        </header>
      </div>
    </section>
  );
};
export default SetlistEmpty;
