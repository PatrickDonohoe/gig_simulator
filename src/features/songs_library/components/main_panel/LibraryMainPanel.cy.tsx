import { MemoryRouter } from 'react-router';

import FiltersProvider from '@/context/filters/FiltersProvider';
import { useLibraryStore } from '@/stores/useLibraryStore';
import LibraryMainPanel from '@/features/songs_library/components/main_panel/LibraryMainPanel';
import type { SongType } from '@/types/SongType';

describe('<LibraryMainPanel>', () => {
  const songs: SongType[] = [
    {
      id: 'song1',
      title: 'song1a',
      artists: 'artist1',
      key: 'C',
      mode: 'major',
      tempo: 120,
      duration: 400,
    },

    {
      id: 'song2',
      title: 'song2a',
      artists: 'artist2',
      key: 'D',
      mode: 'minor',
      tempo: 132,
      duration: 522,
    },
  ];
  const mountPanel = () =>
    cy.mount(
      <MemoryRouter>
        <FiltersProvider>
          <LibraryMainPanel />
        </FiltersProvider>
      </MemoryRouter>,
    );

  beforeEach(() => {
    useLibraryStore.setState({ librarySongs: [], status: 'idle' });
  });

  it('shows the loading status while the library is not ready', () => {
    useLibraryStore.setState({ status: 'loading' });
    mountPanel();

    cy.get('[role="status"]').should('exist').and('contain.text', 'Loading...');
  });

  it('removes the loading status once the library is ready', () => {
    mountPanel();
    cy.get('[role="status"]').should('exist');

    cy.then(() => useLibraryStore.setState({ status: 'ready' }));

    cy.get('[role="status"]').should('not.exist');
    cy.get('#library-empty').should('exist');
  });

  it('shows the library filled component once the status is ready and the library has at least one song', () => {
    mountPanel();
    cy.get('[role="status"]').should('exist');

    cy.then(() => useLibraryStore.setState({ librarySongs: songs }));
    cy.then(() => useLibraryStore.setState({ status: 'ready' }));

    cy.get('[role="status"]').should('not.exist');
    cy.get('#library-filled').should('be.visible');
  });
});
