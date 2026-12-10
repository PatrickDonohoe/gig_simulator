import { FormProvider, useForm } from 'react-hook-form';
import { MemoryRouter } from 'react-router';

import type { FormValues } from '@/hooks/use_setlist/useSetlist';

import SetlistSongTile from '@/components/tiles/SetlistSongTile';
import type { SongTileProps } from '@/features/create_setlist/types/TileProps';
import FiltersProvider from '@/context/filters/FiltersProvider';
import type { SongField } from '@/features/create_setlist/types/TileProps';

// Local wrapper to inject RHF tools
const SetlistSongTileWrapper = (props: {
  getSongData: SongTileProps['commonTileProps']['getSongData'];
  onMove: SongTileProps['commonTileProps']['onMove'];
  onRemove: SongTileProps['commonTileProps']['onRemove'];
}) => {
  const field: SongField = { kind: 'song', songId: 'song-123', id: '0' };

  // SetlistSongTile reads the form via useFormContext, so it needs a provider.
  // The form's setlist mirrors the field passed in (minus the field-array id).
  const methods = useForm<FormValues>({
    defaultValues: {
      setlistName: 'Mock Setlist',
      setlist: [{ kind: 'song', songId: field.songId }],
    },
  });

  return (
    <FormProvider {...methods}>
      <MemoryRouter>
        <SetlistSongTile
          field={field}
          index={0}
          commonTileProps={{
            getSongData: props.getSongData,
            onMove: props.onMove,
            onRemove: props.onRemove,
          }}
        />
      </MemoryRouter>
    </FormProvider>
  );
};

describe('<SetlistSongTile>', () => {
  it('mounts and renders song data', () => {
    // mocking the standard function prop
    const mockGetSongData = cy.stub().returns({
      id: 'song-123',
      title: 'Mock Song Title',
      artist: 'Mock Artist',
      genre: 'rock',
      key: 'C',
      tempo: 132,
      duration: 330,
    });

    const mockRemove = cy.stub();

    // Passing simple mock arrays and the stubbed functions into the wrapper
    cy.mount(
      <FiltersProvider>
        <SetlistSongTileWrapper
          getSongData={mockGetSongData}
          onMove={cy.stub()}
          onRemove={mockRemove}
        />
      </FiltersProvider>,
    );

    // verifying it works
    cy.get('h2').should('be.visible').and('contain.text', 'Mock Song Title');
  });
  // it('displays ');
});
