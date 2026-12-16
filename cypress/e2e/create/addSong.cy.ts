describe('adding song to library', () => {
  const reccoUrl = 'https://api.reccobeats.com/v1/track/';
  beforeEach(() => {
    cy.intercept('GET', `${reccoUrl}search*`, {
      fixture: 'searchResults.json',
    }).as('searchTracks');
  });

  it('loads the page with the modal closed', () => {
    cy.visit('/dash/create');
    cy.getByData('page').should('exist');
    cy.get('#song_form').should('not.exist');
  });

  it('navigates to the add song modal as route when the "add song +" button is clicked', () => {
    cy.visit('/dash/create');
    cy.get('#sidebar-header-button').click();
    cy.url().should('include', 'add-song');
  });

  it("allows user input into the form's searchbar and submits", () => {
    const song = {
      title: 'Sonata',
      artist: 'Beethoven',
      genre: 'Classical',
      key: 'D minor',
      tempo: '120',
      minutes: 7,
      seconds: 30,
    };

    cy.visit('/dash/create');
    cy.get('#sidebar-header-button').click();
    cy.url().should('include', 'add-song');
    cy.get('p').should(
      'contain.text',
      'Search for a song by title to get started.',
    );
    cy.get('#title').type(song.title);
    cy.get('#search-submit').click();

    // 1. The argument reached handleSearch -> URL params
    cy.location('search').should('include', `searchText=${song.title}`);

    // 2. The argument reached the API call
    cy.wait('@searchTracks')
      .its('request.url')
      .then((url) => {
        expect(new URL(url).searchParams.get('searchText')).to.eq(song.title);
      });
  });

  context('md breakpoint and above', () => {
    beforeEach(() => {
      cy.viewport('ipad-2'); // tailwind's md breakpoint
      cy.visit('/dash/create/add-song?searchText=sonata');
      cy.wait('@searchTracks');
    });

    it('shows results as a table when the viewport is above a medium breakpoint', () => {
      cy.get('#results-table').should('be.visible');
      cy.get('#stacked-cards').should('not.be.visible');
      cy.get('#86f86f5b-8af6-448c-9eea-a9d1ee1ccdf1-title').should(
        'have.text',
        'Sonata',
      );
      cy.get('#87736318-4ea6-47e3-a799-d76ad6a796ed-artists').should(
        'have.text',
        'Adalberto junior Gómez galvis, et al.',
      );
      cy.get('#87736318-4ea6-47e3-a799-d76ad6a796ed-durationSec').should(
        'have.text',
        '03:40',
      );
    });

    it('loads the song form upon selection of a search result', () => {
      const id = '86f86f5b-8af6-448c-9eea-a9d1ee1ccdf1';
      cy.intercept('GET', `${reccoUrl}${id}`, {
        fixture: 'track.json',
      }).as('getTrack');
      cy.intercept('GET', `${reccoUrl}${id}/audio-features`, {
        fixture: 'trackAudio.json',
      }).as('getAudio');

      cy.get(`#select-${id}`).click();

      // Don't cy.wait() on the aliases: in dev, StrictMode mounts the route
      // twice and React Query aborts the first request, which never gets a
      // response, so cy.wait() can hang on it. Assert on the rendered form
      // instead; artist comes from track.json, tempo from trackAudio.json.
      cy.url().should('include', `track/${id}`);
      cy.getByData('song_form').should('be.visible');
      cy.getByData('input-title').should('have.value', 'Sonata');
      cy.getByData('input-artists').should('have.value', 'CHOSMAN');
      cy.getByData('input-tempo').should('have.value', '180');
    });
  });

  context('below md breakpoint', () => {
    beforeEach(() => {
      cy.viewport('iphone-x'); // below tailwind's md breakpoint
      cy.visit('/dash/create/add-song?searchText=sonata');
      cy.wait('@searchTracks');
    });

    it('shows results as a set of stacked cards when the viewport is below a medium breakpoint', () => {
      cy.get('#results-tile-86f86f5b-8af6-448c-9eea-a9d1ee1ccdf1').should(
        'be.visible',
      );
    });

    it('loads the song form upon selection of a search result', () => {
      const id = '86f86f5b-8af6-448c-9eea-a9d1ee1ccdf1';
      cy.intercept('GET', `${reccoUrl}${id}`, {
        fixture: 'track.json',
      }).as('getTrack');
      cy.intercept('GET', `${reccoUrl}${id}/audio-features`, {
        fixture: 'trackAudio.json',
      }).as('getAudio');

      cy.getByData(`tile-select-${id}`).click();

      // See the md test above for why this doesn't cy.wait() on the aliases.
      cy.url().should('include', `track/${id}`);
      cy.getByData('song_form').should('be.visible');
      cy.getByData('input-title').should('have.value', 'Sonata');
      cy.getByData('input-artists').should('have.value', 'CHOSMAN');
      cy.getByData('input-tempo').should('have.value', '180');
    });
  });

  it('shows no results found when the db does not return any results upon searchbar submit', () => {
    cy.intercept('GET', `${reccoUrl}search*`, {
      fixture: 'noResults.json',
    }).as('noResults');
    cy.visit('/dash/create/add-song?searchText=asdfasd;flkjasdf');
    cy.wait('@noResults');

    cy.get('#no-results').should('be.visible');
    cy.getByData('not-found').should(
      'contain.text',
      'No songs found for "asdfasd;flkjasdf". Click below to create your own.',
    );
  });
});

describe('song form duration inputs', () => {
  const savedSongs = () =>
    cy
      .window()
      .then((win) =>
        Object.values(JSON.parse(win.localStorage.getItem('songs') ?? '{}')),
      );

  beforeEach(() => {
    cy.visit('/dash/library/tile/add-song/new/Sonata');
    cy.getByData('input-title').clear().type('Sonata');
    cy.getByData('input-artists').type('Beethoven');
  });

  it('shows a numeric keypad on touch devices', () => {
    cy.get('#duration-minutes')
      .should('have.attr', 'type', 'text')
      .and('have.attr', 'inputmode', 'numeric');
    cy.get('#duration-seconds')
      .should('have.attr', 'type', 'text')
      .and('have.attr', 'inputmode', 'numeric');
  });

  it('shows an error and does not save when the duration is not a whole number', () => {
    cy.get('#duration-minutes').clear().type('1.5');
    cy.get('#duration-seconds').clear().type('abc');
    cy.getByData('submit_button').click();

    cy.get('#duration-minutes')
      .should('have.attr', 'aria-invalid', 'true')
      .parent()
      .should('contain.text', 'Whole numbers only');
    cy.get('#duration-seconds')
      .should('have.attr', 'aria-invalid', 'true')
      .parent()
      .should('contain.text', 'Whole numbers only');
    savedSongs().should('have.length', 0);
  });

  it('saves the song once the duration is corrected', () => {
    cy.get('#duration-minutes').clear().type('1.5');
    cy.getByData('submit_button').click();
    cy.getByData('input_error').should('contain.text', 'Whole numbers only');

    cy.get('#duration-minutes').clear().type('7');
    cy.get('#duration-seconds').clear().type('30');
    cy.getByData('submit_button').click();

    savedSongs()
      .should('have.length', 1)
      .its('0')
      .should('include', { title: 'Sonata', duration: 450 });
  });
});
