import MoveTileForm from '@/features/create_setlist/components/sidebar/song_library_tile/MoveTileForm';

describe('<MoveTileForm>', () => {
  const LABEL = 'Choose a position for this song.';

  const mountForm = (options: number[] = [1, 2, 3]) => {
    const setlistInsert = cy.stub().as('setlistInsert');
    const onDone = cy.stub().as('onDone');
    cy.mount(
      <MoveTileForm
        songId="song-1"
        options={options}
        setlistInsert={setlistInsert}
        onDone={onDone}
      />,
    );
    return { setlistInsert, onDone };
  };

  describe('rendering and labelling', () => {
    it('lists one option per position, defaulting to the end of the setlist', () => {
      mountForm([1, 2, 3]);

      cy.get('select option').should('have.length', 3);
      cy.get('select option').eq(0).should('have.text', 'Song #1');
      cy.get('select option').eq(2).should('have.text', 'Song #3');
      cy.get('select').should('have.value', '3');
    });

    it('labels the select with its visible label', () => {
      mountForm();

      cy.get('select').should(($select) => {
        const labels = ($select[0] as HTMLSelectElement).labels!;
        expect(labels).to.have.length(1);
        expect(labels[0].textContent).to.equal(LABEL);
      });
    });

    it('names the group with the same label for screen readers', () => {
      mountForm();

      cy.get('[role=group]')
        .invoke('attr', 'aria-labelledby')
        .then((labelId) => {
          cy.get(`[id="${labelId}"]`).should('have.text', LABEL);
        });
    });
  });

  describe('moving the song', () => {
    it('inserts at the end of the setlist by default, then calls onDone', () => {
      const { setlistInsert, onDone } = mountForm([1, 2, 3]);

      cy.contains('button', 'Move').click();

      cy.get('@setlistInsert').should('have.been.calledOnceWithExactly', 2, {
        kind: 'song',
        songId: 'song-1',
      });
      cy.get('@onDone').should('have.been.calledOnce');
      cy.then(() => expect(setlistInsert).to.have.been.calledBefore(onDone));
    });

    it('converts the chosen 1-based position to a 0-based index', () => {
      mountForm([1, 2, 3]);

      cy.get('select').select('Song #1');
      cy.contains('button', 'Move').click();

      cy.get('@setlistInsert').should('have.been.calledOnceWith', 0);
    });

    it('inserts at index 0 into an empty setlist', () => {
      mountForm([1]);

      cy.get('select').should('have.value', '1');
      cy.contains('button', 'Move').click();

      cy.get('@setlistInsert').should('have.been.calledOnceWith', 0);
    });
  });

  // Enter uses the custom cy.pressEnter() (cypress/support/commands.ts):
  // neither cy.press(ENTER) nor cy.type('{enter}') clicks a React button.
  describe('keyboard', () => {
    it('tabs from the select to the Move button', () => {
      mountForm();

      cy.get('select').focus();
      cy.press(Cypress.Keyboard.Keys.TAB);

      cy.focused().should('have.text', 'Move');
    });

    it('moves the song with Enter on the Move button', () => {
      mountForm([1, 2, 3]);

      cy.get('select').select('Song #2').focus();
      cy.press(Cypress.Keyboard.Keys.TAB);
      cy.pressEnter();

      cy.get('@setlistInsert').should('have.been.calledOnceWith', 1);
      cy.get('@onDone').should('have.been.calledOnce');
    });

    it('moves the song with Space on the Move button', () => {
      mountForm([1, 2, 3]);

      cy.contains('button', 'Move').focus();
      cy.press(Cypress.Keyboard.Keys.SPACE);

      cy.get('@setlistInsert').should('have.been.calledOnceWith', 2);
    });
  });
});
