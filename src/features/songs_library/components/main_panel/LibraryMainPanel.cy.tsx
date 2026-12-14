import { MemoryRouter } from 'react-router';

import FiltersProvider from '@/context/filters/FiltersProvider';
import { useLibraryStore } from '@/stores/useLibraryStore';
import LibraryMainPanel from '@/features/songs_library/components/main_panel/LibraryMainPanel';
import type { SongType } from '@/types/SongType';
import { DEMO_SONGS } from '@/utils/demo_library/demoSongs';
import { DEMO_SETLISTS } from '@/utils/demo_library/demoSetlists';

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

  it('loads the demo library from the empty state and saves it to local storage', () => {
    localStorage.removeItem('songs');
    localStorage.removeItem('setlists');
    useLibraryStore.setState({ status: 'ready' });
    mountPanel();

    cy.get('#library-empty').should('be.visible');
    cy.get('#load-demo-library').click();

    cy.get('#library-empty').should('not.exist');
    cy.get('#library-filled').should('be.visible');
    cy.then(() => {
      expect(useLibraryStore.getState().librarySongs).to.have.length(
        DEMO_SONGS.length,
      );
      const stored = JSON.parse(localStorage.getItem('songs') ?? '{}');
      expect(Object.keys(stored)).to.have.length(DEMO_SONGS.length);
      const storedSetlists = JSON.parse(
        localStorage.getItem('setlists') ?? '{}',
      );
      expect(Object.keys(storedSetlists)).to.have.length(
        DEMO_SETLISTS.length,
      );
    });
  });
});
