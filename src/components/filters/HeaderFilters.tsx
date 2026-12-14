import { useState } from 'react';

import useFilters from '@/hooks/useFilters';
import type { FilterType } from '@/context/filters/FiltersContext';
import Filter from '@/components/setlist/Filter';
import ChevronToggle from '@/components/buttons/ChevronToggle';

const filters: FilterType[] = ['artists', 'tempo', 'duration', 'key'];

const HeaderFilters = () => {
  const [isOpen, setIsOpen] = useState<boolean>(true);

  const { activeFilters, handleFilter, resetFilters } = useFilters();

  const toggleOpen = () => setIsOpen((prev) => !prev);

  return (
    <section
      id="header-filters"
      className="flex flex-row flex-wrap items-center justify-center gap-1 space-x-2 px-2 pb-4"
    >
      <div className="flex items-center gap-1">
        <h2 className="text-center text-lg font-semibold text-text-main">
          Filters:
        </h2>

        <ChevronToggle
          isOpen={isOpen}
          toggleOpen={toggleOpen}
          label="Filters"
        />
      </div>

      <div
        data-cy="filters"
        className={`${isOpen ? 'flex' : 'hidden sm:flex'} flex-wrap items-center justify-center gap-x-6 gap-y-2 rounded-lg border-2 border-border-bold p-2`}
      >
        {filters.map((f) => (
          <Filter
            key={f}
            isChecked={activeFilters.includes(f)}
            id={f}
            handleFilter={() => handleFilter(f)}
          />
        ))}

        <button
          className="flex-none rounded-md bg-bg-main px-4 font-semibold text-text-main underline ring ring-border-bold hover:bg-bg-surface hover:text-text-muted"
          type="button"
          onClick={resetFilters}
        >
          Clear All
        </button>
      </div>
    </section>
  );
};
export default HeaderFilters;
