import type { SongType } from '@/types/SongType';

describe('all changes between list and tile views on the library page', () => {
  const song1: SongType = {
    id: 'song1',
    title: 'song1a',
    artists: 'artist1',
    key: 'C',
    mode: 'major',
    tempo: 120,
    duration: 400,
  };

  const song2: SongType = {
    id: 'song2',
    title: 'song2a',
    artists: 'artist2',
    key: 'D',
    mode: 'minor',
    tempo: 132,
    duration: 522,
  };

  // Assumes default test window size of roughly lg size
  it('navigates to the library page in tile view from the indexed address', () => {
    cy.visit('/dash/library', {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'songs',
          JSON.stringify({ [song1.id]: song1, [song2.id]: song2 }),
        );
      },
    });
    cy.url().should('include', 'tile');
    cy.get('#library-page').should('be.visible');
    cy.get('#tile-view').should('be.visible');
  });

  // Assumes default test window size of roughly lg size
  it('navigates to the library page in list view from the view address', () => {
    cy.visit('/dash/library/list', {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'songs',
          JSON.stringify({ [song1.id]: song1, [song2.id]: song2 }),
        );
      },
    });
    cy.url().should('include', 'list');
    cy.get('#list-view').should('be.visible');
  });

  it('navigates to the list view when its link is clicked from the tile view', () => {
    cy.visit('/dash/library', {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'songs',
          JSON.stringify({ [song1.id]: song1, [song2.id]: song2 }),
        );
      },
    });

    cy.get('#list-link').click();
    cy.url().should('include', 'list');
    cy.get('#list-view').should('be.visible');
    cy.get('#tile-view').should('not.be.visible');
  });

  it('navigates to the tile view when its link is clicked from the list view', () => {
    cy.visit('/dash/library/list', {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'songs',
          JSON.stringify({ [song1.id]: song1, [song2.id]: song2 }),
        );
      },
    });

    cy.get('#list-view').should('be.visible');
    cy.get('#tile-link').click();
    cy.url().should('include', 'tile');
    cy.get('#tile-view').should('be.visible');
    cy.get('#list-view').should('not.exist');
  });

  it('opens the edit song form from a list view row', () => {
    cy.visit('/dash/library/list', {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'songs',
          JSON.stringify({ [song1.id]: song1, [song2.id]: song2 }),
        );
      },
    });

    cy.get(`#row-edit-${song1.id}`).click();
    cy.url().should('include', `/dash/library/list/edit-song/${song1.id}`);
  });

  it('deletes a song from a list view row', () => {
    cy.visit('/dash/library/list', {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'songs',
          JSON.stringify({ [song1.id]: song1, [song2.id]: song2 }),
        );
      },
    });

    cy.getByData(`row-delete-button-${song1.id}`).click();
    cy.getByData('delete-dialog').should('be.visible');
    cy.getByData('confirm-button').click();

    cy.getByData('delete-dialog').should('not.exist');
    cy.get(`#list-table tr#${song1.id}`).should('not.exist');
    cy.get(`#list-table tr#${song2.id}`).should('be.visible');
  });

  it('shows the empty library message when there are no songs in the library', () => {
    cy.visit('/dash/library');
    cy.get('#library-empty').should('be.visible');
    cy.get('#library-filled').should('not.exist');
  });

  context('mobile', () => {
    beforeEach(() => cy.viewport('iphone-x'));
    it('hides the list view', () => {
      cy.visit('/dash/library/list', {
        onBeforeLoad(win) {
          win.localStorage.setItem(
            'songs',
            JSON.stringify({ [song1.id]: song1, [song2.id]: song2 }),
          );
        },
      });
      cy.get('#list-view').should('not.exist');
      cy.get('#list-link').should('not.be.visible');
    });

    it('shows the empty library message when there are no songs in the library', () => {
      cy.visit('/dash/library');
      cy.get('#library-empty').should('be.visible');
      cy.get('#library-filled').should('not.exist');
    });
  });

  it('navigates to the add song form from an empty library', () => {
    cy.visit('/dash/library');
    cy.get('#library-empty').should('be.visible');
    cy.get('#add-song').click();

    cy.url().should('include', 'add-song');
    cy.get('#song-search-step').should('be.visible');
  });

  it('navigates to the add song form from a filled library', () => {
    cy.visit('/dash/library');
    cy.get('#library-empty').should('be.visible');
    cy.get('#load-demo-library').click();
    cy.get('#library-filled').should('be.visible');
    cy.get('#add-song-header').click();

    cy.url().should('include', 'add-song');
    cy.get('#song-search-step').should('be.visible');
  });
});
