describe('Delete a song from the library', () => {
  const visitLibrary = () => {
    cy.visit('/dash/library');
    cy.get('#load-demo-library').click();
    cy.getByData('delete-button-demo-14').click();
    cy.getByData('delete-dialog').should('be.visible');
  };

  it('closes the modal when clicked outside of', () => {
    visitLibrary();

    cy.get('body').click('topLeft');
    cy.getByData('delete-dialog').should('not.exist');
  });

  it('closes the modal when the "esc" key is pressed', () => {
    visitLibrary();

    cy.press(Cypress.Keyboard.Keys.ESC);
    cy.getByData('delete-dialog').should('not.exist');
    cy.get('#library-filled').should('be.visible');
  });

  it('closes the modal when the "cancel" button is clicked', () => {
    visitLibrary();

    cy.getByData('cancel-button').click();
    cy.getByData('delete-dialog').should('not.exist');
    cy.get('#library-filled').should('be.visible');
  });

  it('does not close the modal when clicked inside of', () => {
    visitLibrary();

    cy.getByData('delete-dialog').click('top');
    cy.getByData('delete-dialog').should('be.visible');
  });

  it('removes the song from the library and closes the modal when the "Confirm" button is clicked', () => {
    visitLibrary();

    cy.getByData('confirm-button').click();
    cy.getByData('tile-demo-14').should('not.exist');
    cy.get('#tile-view').children().should('have.length', 21);
  });

  it('removes the song from associated setlists', () => {
    visitLibrary();

    cy.getByData('confirm-button').click();
    cy.visit('/dash/review/demo-setlist-01');
    cy.get('#tile-shell-demo-14').should('not.exist');
  });

  it('displays the correct data the second time Dialog is opened', () => {
    visitLibrary();

    cy.getByData('cancel-button').click();
    cy.getByData('delete-button-demo-09').click();
    cy.getByData('delete-dialog')
      .find('h2')
      .should('have.text', 'Delete "Billie Jean"?');
  });
});
