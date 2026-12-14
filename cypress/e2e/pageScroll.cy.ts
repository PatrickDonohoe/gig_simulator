import type { SubmitSetlistType } from '@/features/create_setlist/types/SubmitSetlistType';
import type { SongType } from '@/types/SongType';

/**
 * Page layout contract (PageLayout.tsx): the header stays put and everything
 * below it scrolls as one unit inside #page-layout-content. The window never
 * scrolls.
 *
 * Exception: sidebar lists (library songs, saved setlists) scroll on their own
 * from the sm breakpoint up, so a song at the bottom of a long library can be
 * dragged to the setlist without dragging past the whole page.
 */
describe('page and sidebar scrolling', () => {
  const COUNT = 40;

  const songs: SongType[] = Array.from({ length: COUNT }, (_, i) => ({
    id: `song-${i}`,
    title: `Song ${i}`,
    artists: `Artist ${i}`,
    key: 'C',
    mode: 'major',
    tempo: 120,
    duration: 200,
  }));
  const lastSong = songs[COUNT - 1];

  const longSetlist: SubmitSetlistType = {
    setlistId: 'sl1',
    setlistName: 'Long setlist',
    setlistSongs: songs.map((s) => ({ kind: 'song', songId: s.id })),
  };

  const manySetlists: SubmitSetlistType[] = Array.from(
    { length: COUNT },
    (_, i) => ({
      setlistId: `sl-${i}`,
      setlistName: `Setlist ${i}`,
      setlistSongs: [{ kind: 'song', songId: songs[0].id }],
    }),
  );
  const lastSetlist = manySetlists[COUNT - 1];

  /** Sidebar lists allowed to scroll independently of the page. */
  const SIDEBAR_LISTS = ['library_wrapper', 'setlists-list'];

  const visitSeeded = (
    url: string,
    setlists: SubmitSetlistType[] = [longSetlist],
  ) =>
    cy.visit(url, {
      onBeforeLoad(win) {
        win.localStorage.setItem(
          'songs',
          JSON.stringify(Object.fromEntries(songs.map((s) => [s.id, s]))),
        );
        win.localStorage.setItem(
          'setlists',
          JSON.stringify(
            Object.fromEntries(setlists.map((sl) => [sl.setlistId, sl])),
          ),
        );
      },
    });

  const describeEl = (el: HTMLElement) =>
    `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''}${
      el.dataset.cy ? `[data-cy=${el.dataset.cy}]` : ''
    }`;

  /**
   * The window never scrolls, and the content area is the only scroll container
   * apart from the sidebar lists.
   */
  const assertPageIsTheScroller = () => {
    cy.document().then((doc) => {
      const win = doc.defaultView!;
      const content = doc.getElementById('page-layout-content')!;

      expect(
        doc.documentElement.scrollHeight,
        'document height (window must not scroll)',
      ).to.be.at.most(win.innerHeight);

      expect(
        content.scrollHeight,
        '#page-layout-content overflows (test data is tall enough)',
      ).to.be.greaterThan(content.clientHeight);

      const nestedScrollers = [
        ...content.querySelectorAll<HTMLElement>('*'),
      ].filter((el) => {
        if (SIDEBAR_LISTS.includes(el.dataset.cy ?? '')) return false;
        const { overflowY } = win.getComputedStyle(el);
        return (
          (overflowY === 'auto' || overflowY === 'scroll') &&
          el.scrollHeight > el.clientHeight + 1
        );
      });
      expect(
        nestedScrollers.map(describeEl),
        'panels other than sidebar lists scrolling on their own',
      ).to.have.lengthOf(0);
    });
  };

  /** Records the navbar's position, runs `scroll`, then checks it hasn't moved. */
  const withFixedNavbar = (scroll: () => void) => {
    cy.get('#branding-navbar').then(($nav) => {
      const navTopBefore = $nav[0].getBoundingClientRect().top;
      scroll();
      cy.get('#branding-navbar').should(($navAfter) => {
        expect($navAfter[0].getBoundingClientRect().top).to.equal(navTopBefore);
      });
    });
  };

  /** Scrolling the content reveals the last item and leaves the header put. */
  const assertPageScrollsToEnd = (lastItemSelector: string) => {
    withFixedNavbar(() => {
      cy.get('#page-layout-content').scrollTo('bottom');
      cy.get('#page-layout-content')
        .invoke('scrollTop')
        .should('be.greaterThan', 0);
    });

    cy.window().then((win) => {
      cy.get(lastItemSelector).should(($last) => {
        expect(
          $last[0].getBoundingClientRect().bottom,
          'last item within the viewport',
        ).to.be.at.most(win.innerHeight);
      });
    });
  };

  /**
   * The sidebar list scrolls to its last item on its own, without moving the
   * page or the header.
   */
  const assertSidebarScrollsOnItsOwn = (
    listDataCy: string,
    lastItemSelector: string,
  ) => {
    cy.getByData(listDataCy).should(($list) => {
      expect(
        $list[0].scrollHeight,
        `${listDataCy} overflows (it is height-constrained)`,
      ).to.be.greaterThan($list[0].clientHeight);
    });

    withFixedNavbar(() => {
      cy.getByData(listDataCy).scrollTo('bottom');
      cy.getByData(listDataCy).invoke('scrollTop').should('be.greaterThan', 0);
    });
    cy.get('#page-layout-content').invoke('scrollTop').should('equal', 0);

    cy.getByData(listDataCy).then(($list) => {
      const listBottom = $list[0].getBoundingClientRect().bottom;
      cy.get(lastItemSelector).should(($last) => {
        expect(
          $last[0].getBoundingClientRect().bottom,
          'last item within the sidebar list',
        ).to.be.at.most(listBottom + 1);
      });
    });
  };

  /** Tiles keep their natural height instead of shrinking to fit the list. */
  const assertTilesNotClipped = (tileSelector: string) => {
    cy.get(tileSelector).each(($tile) => {
      expect(
        $tile[0].scrollHeight,
        `${$tile.attr('data-song-id')} content fits its tile`,
      ).to.be.at.most($tile[0].clientHeight);
    });
  };

  const libraryLastTile = `[data-song-id="tile-${lastSong.id}"]`;

  const pageCases = [
    {
      name: 'library page (tile view)',
      url: '/dash/library/tile',
      lastItem: `#tile-${lastSong.id}`,
      sizes: ['mobile', 'desktop'],
    },
    {
      // Below sm the library sidebar wraps tiles into the page instead of
      // scrolling, so the page grows. From sm up the sidebar scrolls instead.
      name: 'create setlist page',
      url: '/dash/create',
      lastItem: libraryLastTile,
      sizes: ['mobile'],
    },
    {
      name: 'review setlist page',
      url: `/dash/review/${longSetlist.setlistId}`,
      lastItem: `#tile-shell-${lastSong.id}`,
      sizes: ['mobile', 'desktop'],
    },
  ];

  const viewports = [
    { label: 'mobile', preset: 'iphone-x' },
    { label: 'desktop', preset: 'macbook-15' },
  ] as const;

  viewports.forEach(({ label, preset }) => {
    describe(`at ${label} size`, () => {
      beforeEach(() => cy.viewport(preset));

      pageCases
        .filter(({ sizes }) => sizes.includes(label))
        .forEach(({ name, url, lastItem }) => {
          it(`scrolls the ${name} as one unit with the header fixed`, () => {
            visitSeeded(url);
            cy.get(lastItem).should('exist'); // data has loaded

            assertPageIsTheScroller();
            assertPageScrollsToEnd(lastItem);
          });
        });

      it('does not overflow horizontally', () => {
        visitSeeded('/dash/library/tile');
        cy.get(`#tile-${lastSong.id}`).should('exist');

        cy.get('#page-layout-content').should(($content) => {
          expect($content[0].scrollWidth).to.be.at.most(
            $content[0].clientWidth,
          );
        });
      });

      it('keeps library sidebar tiles at full height', () => {
        visitSeeded('/dash/create');
        cy.get(libraryLastTile).should('exist');

        assertTilesNotClipped('[data-cy=library_wrapper] [data-cy=tile]');
      });
    });
  });

  describe('sidebar lists scroll on their own at desktop size', () => {
    beforeEach(() => cy.viewport('macbook-15'));

    it('scrolls the library sidebar on the create page', () => {
      visitSeeded('/dash/create');
      cy.get(libraryLastTile).should('exist');

      assertSidebarScrollsOnItsOwn('library_wrapper', libraryLastTile);
    });

    it('scrolls the setlists sidebar on the review page', () => {
      visitSeeded('/dash/review', manySetlists);
      cy.getByData(`sidebar-tile-${lastSetlist.setlistId}`).should('exist');

      assertSidebarScrollsOnItsOwn(
        'setlists-list',
        `[data-cy=sidebar-tile-${lastSetlist.setlistId}]`,
      );
    });
  });
});
