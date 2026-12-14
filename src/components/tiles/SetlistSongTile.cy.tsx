import { FormProvider, useForm } from 'react-hook-form';
import { MemoryRouter } from 'react-router';

import type { FormValues } from '@/hooks/use_setlist/useSetlist';
import SetlistSongTile from '@/components/tiles/SetlistSongTile';
import type {
  SongField,
  SongTileProps,
} from '@/features/create_setlist/types/TileProps';
import FiltersProvider from '@/context/filters/FiltersProvider';
import type { SongType } from '@/types/SongType';

type CommonProps = SongTileProps['commonTileProps'];

// SetlistSongTile reads the form via useFormContext (the row count decides
// whether "Move down" is enabled), so it needs a provider whose setlist has
// `rowCount` rows. The tile under test is the row at `index`.
const SetlistSongTileWrapper = ({
  index = 0,
  rowCount = 1,
  editable = true,
  ...commonTileProps
}: CommonProps & { index?: number; rowCount?: number; editable?: boolean }) => {
  const field: SongField = {
    kind: 'song',
    songId: `song-${index}`,
    id: String(index),
  };

  const methods = useForm<FormValues>({
    defaultValues: {
      setlistName: 'Mock Setlist',
      setlist: Array.from({ length: rowCount }, (_, i) => ({
        kind: 'song' as const,
        songId: `song-${i}`,
      })),
    },
  });

  return (
    <FormProvider {...methods}>
      <MemoryRouter>
        <SetlistSongTile
          field={field}
          index={index}
          editable={editable}
          commonTileProps={commonTileProps}
        />
      </MemoryRouter>
    </FormProvider>
  );
};

describe('<SetlistSongTile>', () => {
  const song: SongType = {
    id: 'song-0',
    title: 'Mock Song Title',
    artists: 'Mock Artist',
    key: 'C',
    mode: 'major',
    tempo: 132,
    duration: 330,
  };

  const mountTile = (
    opts: { index?: number; rowCount?: number; editable?: boolean } = {},
  ) => {
    const getSongData = cy.stub().as('getSongData').returns(song);
    const onMove = cy.stub().as('onMove');
    const onRemove = cy.stub().as('onRemove');
    cy.mount(
      <FiltersProvider>
        <SetlistSongTileWrapper
          getSongData={getSongData}
          onMove={onMove}
          onRemove={onRemove}
          {...opts}
        />
      </FiltersProvider>,
    );
  };

  const menuButton = () => cy.get('button[aria-label="Song actions"]');
  const moveUp = () => cy.get('button[aria-label="Move up"]');
  const moveDown = () => cy.get('button[aria-label="Move down"]');
  const editLink = () => cy.get('a[aria-label="Edit song"]');
  const remove = () => cy.get('button[aria-label="Remove from setlist"]');

  /**
   * A finger tap. useClick has `ignoreMouse: true` and reads the pointer type
   * from pointerdown, so a plain .click() (a mouse) would be ignored and the
   * hover handler would open the menu instead.
   */
  const tap = (subject: () => Cypress.Chainable<JQuery<HTMLElement>>) => {
    subject().trigger('pointerdown', {
      eventConstructor: 'PointerEvent',
      pointerType: 'touch',
      isPrimary: true,
    });
    subject().trigger('click', { eventConstructor: 'PointerEvent' });
  };

  it('mounts and renders song data', () => {
    mountTile();

    cy.get('h2').should('be.visible').and('contain.text', 'Mock Song Title');
  });

  it('hides the menu button when the tile is not editable', () => {
    mountTile({ editable: false });

    menuButton().should('not.exist');
  });

  describe('three-dot menu at mobile size', () => {
    beforeEach(() => cy.viewport('iphone-x'));

    it('starts closed', () => {
      mountTile();

      menuButton().should('be.visible');
      moveUp().should('not.exist');
    });

    it('opens on tap and shows every action', () => {
      mountTile({ index: 1, rowCount: 3 });
      tap(menuButton);

      moveUp().should('be.visible');
      moveDown().should('be.visible');
      editLink().should('be.visible');
      remove().should('be.visible');
    });

    it('closes when the menu button is tapped again', () => {
      mountTile();
      tap(menuButton);
      moveUp().should('be.visible');

      tap(menuButton);
      moveUp().should('not.exist');
    });

    it('closes on a tap outside the menu', () => {
      mountTile();
      tap(menuButton);
      moveUp().should('be.visible');

      cy.get('h2').trigger('pointerdown', {
        eventConstructor: 'PointerEvent',
        pointerType: 'touch',
        isPrimary: true,
      });
      moveUp().should('not.exist');
    });

    it('closes with Escape', () => {
      mountTile();
      tap(menuButton);
      moveUp().should('be.visible');

      cy.press(Cypress.Keyboard.Keys.ESC);
      moveUp().should('not.exist');
    });

    it('fits the whole menu on screen', () => {
      mountTile({ index: 1, rowCount: 3 });
      tap(menuButton);
      moveUp().should('be.visible');

      cy.window().then((win) => {
        moveUp()
          .parent()
          .should(($menu) => {
            const rect = $menu[0].getBoundingClientRect();
            expect(rect.left, 'menu left edge').to.be.at.least(0);
            expect(rect.right, 'menu right edge').to.be.at.most(win.innerWidth);
          });
      });
    });

    it('gives every action a touch target of at least 44px', () => {
      mountTile({ index: 1, rowCount: 3 });
      tap(menuButton);
      moveUp().should('be.visible');

      [menuButton, moveUp, moveDown, editLink, remove].forEach((target) => {
        target().should(($el) => {
          // An inline <a> is only as tall as its text line, but a tap on its
          // icon still follows the link, so use whichever box is bigger.
          const own = $el[0].getBoundingClientRect();
          const icon = $el.find('svg')[0]?.getBoundingClientRect() ?? own;
          const width = Math.max(own.width, icon.width);
          const height = Math.max(own.height, icon.height);
          expect(width, `${$el.attr('aria-label')} width`).to.be.at.least(44);
          expect(height, `${$el.attr('aria-label')} height`).to.be.at.least(44);
        });
      });
    });

    describe('actions', () => {
      it('moves the song up one row', () => {
        mountTile({ index: 1, rowCount: 3 });
        tap(menuButton);

        tap(moveUp);
        cy.get('@onMove').should('have.been.calledOnceWithExactly', 1, 0);
      });

      it('moves the song down one row', () => {
        mountTile({ index: 1, rowCount: 3 });
        tap(menuButton);

        tap(moveDown);
        cy.get('@onMove').should('have.been.calledOnceWithExactly', 1, 2);
      });

      it('disables "Move up" on the first row', () => {
        mountTile({ index: 0, rowCount: 3 });
        tap(menuButton);

        moveUp().should('be.disabled');
        moveDown().should('not.be.disabled');
      });

      it('disables "Move down" on the last row', () => {
        mountTile({ index: 2, rowCount: 3 });
        tap(menuButton);

        moveUp().should('not.be.disabled');
        moveDown().should('be.disabled');
      });

      it('disables both moves when the song is the only row', () => {
        mountTile({ index: 0, rowCount: 1 });
        tap(menuButton);

        moveUp().should('be.disabled');
        moveDown().should('be.disabled');
      });

      it('removes the song from the setlist', () => {
        mountTile({ index: 1, rowCount: 3 });
        tap(menuButton);

        tap(remove);
        cy.get('@onRemove').should('have.been.calledOnceWithExactly', 1);
      });

      it('links to the edit form for this song', () => {
        mountTile({ index: 1, rowCount: 3 });
        tap(menuButton);

        editLink().should('have.attr', 'href', '/edit-song/song-1');
      });
    });
  });

  describe('three-dot menu with the keyboard', () => {
    it('opens with Space on the focused menu button', () => {
      mountTile();
      menuButton().focus();

      cy.press(Cypress.Keyboard.Keys.SPACE);
      moveUp().should('be.visible');
    });
  });
});
