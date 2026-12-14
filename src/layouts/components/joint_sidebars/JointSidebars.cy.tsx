import { MemoryRouter } from 'react-router';

import JointSidebars, {
  type JointSidebarsProps,
} from '@/layouts/components/joint_sidebars/JointSidebars';
import type { SongLibrarySidebarProps } from '@/features/create_setlist/components/sidebar/SongLibrarySidebar';
import type { SongType } from '@/types/SongType';

describe('<JointSidebars>', () => {
  const songs: SongType[] = [
    {
      id: 'song-123',
      title: 'Mock Song Title',
      artists: 'Mock Artist',
      key: 'C',
      mode: 'major',
      tempo: 132,
      duration: 330,
    },
  ];

  const buildProps = (
    overrides: Partial<JointSidebarsProps> = {},
  ): JointSidebarsProps => ({
    sidebar: {
      songs,
      setlistInsert: cy
        .stub()
        .as(
          'setlistInsert',
        ) as unknown as SongLibrarySidebarProps['setlistInsert'],
      setlistLength: 0,
    },
    collapsibleLibrary: false,
    libraryOpen: true,
    ...overrides,
  });

  const mountSidebars = (overrides: Partial<JointSidebarsProps> = {}) =>
    cy.mount(
      <MemoryRouter>
        <JointSidebars {...buildProps(overrides)} />
      </MemoryRouter>,
    );

  beforeEach(() => {
    // SetlistSidebar reads saved setlists from localStorage via useReview
    localStorage.removeItem('setlists');
  });

  it('shows only the library sidebar on the create page', () => {
    mountSidebars({ collapsibleLibrary: false, libraryOpen: false });

    cy.get('[data-cy=library_wrapper]').should('exist');
    cy.get('[data-cy=setlists-sidebar]').should('not.exist');
  });

  it('shows both sidebars on the review page when the library is open', () => {
    mountSidebars({ collapsibleLibrary: true, libraryOpen: true });

    cy.get('[data-cy=setlists-sidebar]').should('exist');
    cy.get('[data-cy=library_wrapper]').should('exist');
  });

  it('hides the library sidebar on the review page when the library is closed', () => {
    mountSidebars({ collapsibleLibrary: true, libraryOpen: false });

    cy.get('[data-cy=setlists-sidebar]').should('exist');
    cy.get('[data-cy=library_wrapper]').should('not.exist');
  });

  // Selecting by accessible name also checks each chevron has one.
  const libraryChevron = () => cy.get('button[aria-label="Toggle Library"]');
  const setlistsChevron = () => cy.get('button[aria-label="Toggle Setlists"]');

  describe('chevron toggles below the sm breakpoint (mobile)', () => {
    beforeEach(() => cy.viewport('iphone-x'));

    it('shows the library chevron expanded with the songs visible by default', () => {
      mountSidebars();

      libraryChevron()
        .should('be.visible')
        .and('have.attr', 'aria-expanded', 'true');
      cy.get('[data-cy=library_wrapper]').should('be.visible');
    });

    it('collapses and re-expands the library songs', () => {
      mountSidebars();

      libraryChevron().click();
      libraryChevron().should('have.attr', 'aria-expanded', 'false');
      cy.get('[data-cy=library_wrapper]').should('not.be.visible');

      libraryChevron().click();
      libraryChevron().should('have.attr', 'aria-expanded', 'true');
      cy.get('[data-cy=library_wrapper]').should('be.visible');
    });

    it('keeps the library header visible while the songs are collapsed', () => {
      mountSidebars();

      libraryChevron().click();
      cy.get('[data-cy=library-sidebar] [data-cy=h1]')
        .should('be.visible')
        .and('contain.text', 'Library');
    });

    it('shows a chevron for each sidebar on the review page', () => {
      mountSidebars({ collapsibleLibrary: true, libraryOpen: true });

      libraryChevron().should('be.visible');
      setlistsChevron()
        .should('be.visible')
        .and('have.attr', 'aria-expanded', 'true');
    });

    it('toggles the setlists chevron state', () => {
      mountSidebars({ collapsibleLibrary: true, libraryOpen: true });

      setlistsChevron().click();
      setlistsChevron().should('have.attr', 'aria-expanded', 'false');

      setlistsChevron().click();
      setlistsChevron().should('have.attr', 'aria-expanded', 'true');
    });

    it('toggles each sidebar independently', () => {
      mountSidebars({ collapsibleLibrary: true, libraryOpen: true });

      libraryChevron().click();
      libraryChevron().should('have.attr', 'aria-expanded', 'false');
      setlistsChevron().should('have.attr', 'aria-expanded', 'true');

      setlistsChevron().click();
      setlistsChevron().should('have.attr', 'aria-expanded', 'false');
      libraryChevron().should('have.attr', 'aria-expanded', 'false');
    });
  });

  describe('chevron toggles at and above the sm breakpoint', () => {
    beforeEach(() => cy.viewport('macbook-15'));

    it('hides both chevrons and shows the library songs', () => {
      mountSidebars({ collapsibleLibrary: true, libraryOpen: true });

      libraryChevron().should('not.be.visible');
      setlistsChevron().should('not.be.visible');
      cy.get('[data-cy=library_wrapper]').should('be.visible');
      cy.get('[data-cy=setlists-list]').should('be.visible');
    });

    it('switches the chevron on exactly at the sm breakpoint (640px)', () => {
      cy.viewport(639, 800);
      mountSidebars();
      libraryChevron().should('be.visible');

      cy.viewport(640, 800);
      libraryChevron().should('not.be.visible');
    });

    it('shows the library songs after collapsing on mobile and resizing to sm', () => {
      cy.viewport('iphone-x');
      mountSidebars();
      libraryChevron().click();
      cy.get('[data-cy=library_wrapper]').should('not.be.visible');

      cy.viewport(640, 800);
      cy.get('[data-cy=library_wrapper]').should('be.visible');

      // Back on mobile, the collapsed state is still respected.
      cy.viewport('iphone-x');
      cy.get('[data-cy=library_wrapper]').should('not.be.visible');
    });
  });
});
