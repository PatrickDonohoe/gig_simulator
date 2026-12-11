import SongLibraryTile, {
  type SongLibraryTileProps,
} from '@/features/create_setlist/components/sidebar/song_library_tile/SongLibraryTile';
import type { SongType } from '@/types/SongType';

/**
 * The plus button + MoveTileForm is the non-drag way to add a song: for
 * keyboard users, screen-reader users and older mobile devices.
 */
describe('<SongLibraryTile> keyboard and screen-reader path', () => {
  const songs: SongType[] = [
    {
      id: 'song-1',
      title: 'First Song',
      artists: 'Artist 1',
      key: 'C',
      mode: 'major',
      tempo: 120,
      duration: 200,
    },
    {
      id: 'song-2',
      title: 'Second Song',
      artists: 'Artist 2',
      key: 'D',
      mode: 'minor',
      tempo: 100,
      duration: 180,
    },
  ];

  // Two tiles, so tab order is realistic: without focus management, Tab after
  // opening a menu would land on the next tile instead of in the menu.
  const mountTiles = () => {
    const setlistInsert = cy
      .stub()
      .as('setlistInsert') as unknown as SongLibraryTileProps['setlistInsert'];
    cy.mount(
      <div>
        {/* Known starting point for Tab, independent of runner focus. */}
        <button type="button" id="tab-start">
          start
        </button>
        {songs.map((song) => (
          <SongLibraryTile
            key={song.id}
            song={song}
            setlistInsert={setlistInsert}
            setlistLength={2}
          />
        ))}
      </div>,
    );
    cy.get('#tab-start').focus();
  };

  const addButton = () => cy.get('[data-song-id="tile-song-1"] button');
  const menu = () => cy.get('#move-tile-song-1');

  // Enter uses the custom cy.pressEnter() (cypress/support/commands.ts):
  // neither cy.press(ENTER) nor cy.type('{enter}') clicks a React button.

  // cy commands can't run inside a should() callback, so compare against the
  // DOM directly.
  const expectFocusOnAddButton = () =>
    cy.focused().should(($el) => {
      const button = Cypress.$('[data-song-id="tile-song-1"] button')[0];
      expect($el[0], 'focus on the first tile add button').to.equal(button);
    });

  describe('opening and closing with the keyboard', () => {
    it('reaches the add button with Tab', () => {
      mountTiles();

      cy.press(Cypress.Keyboard.Keys.TAB);
      expectFocusOnAddButton();
    });

    it('opens the move form with Enter', () => {
      mountTiles();
      cy.press(Cypress.Keyboard.Keys.TAB);

      cy.pressEnter();
      menu().should('be.visible');
    });

    it('opens the move form with Space', () => {
      mountTiles();
      cy.press(Cypress.Keyboard.Keys.TAB);

      cy.press(Cypress.Keyboard.Keys.SPACE);
      menu().should('be.visible');
    });

    it('closes the move form with Escape', () => {
      mountTiles();
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.pressEnter();
      menu().should('be.visible');

      cy.press(Cypress.Keyboard.Keys.ESC);
      menu().should('not.exist');
    });
  });

  describe('focus management', () => {
    it('moves focus into the move form when it opens', () => {
      mountTiles();
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.pressEnter();

      cy.focused().should('match', '#move-tile-song-1 select');
    });

    it('adds the song with the keyboard alone and returns focus to the add button', () => {
      mountTiles();
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.pressEnter();

      cy.focused().should('match', '#move-tile-song-1 select');
      cy.focused().select('Song #1');
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.focused().should('have.text', 'Move');
      cy.pressEnter();

      cy.get('@setlistInsert').should('have.been.calledOnceWithExactly', 0, {
        kind: 'song',
        songId: 'song-1',
      });
      menu().should('not.exist');
      expectFocusOnAddButton();
    });

    it('returns focus to the add button when Escape is pressed inside the form', () => {
      mountTiles();
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.pressEnter();
      menu().find('select').focus();

      cy.press(Cypress.Keyboard.Keys.ESC);

      menu().should('not.exist');
      expectFocusOnAddButton();
    });
  });

  describe('screen-reader semantics', () => {
    it('names each add button after its song', () => {
      mountTiles();

      songs.forEach((song) => {
        cy.get(`[data-song-id="tile-${song.id}"] button`)
          .invoke('attr', 'aria-label')
          .should('contain', song.title);
      });
    });

    it('announces whether the move form is open and which element it controls', () => {
      mountTiles();
      addButton().should('have.attr', 'aria-expanded', 'false');

      addButton().click();

      addButton().should('have.attr', 'aria-expanded', 'true');
      addButton()
        .invoke('attr', 'aria-controls')
        .then((id) => {
          cy.get(`[id="${id}"]`).find('#move-tile-song-1').should('exist');
        });
    });

    it('hides the decorative plus icon from screen readers', () => {
      mountTiles();

      addButton().find('svg').should('have.attr', 'aria-hidden', 'true');
    });
  });
});
