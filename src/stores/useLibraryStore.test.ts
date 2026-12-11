import { describe, it, expect, vi, beforeEach } from 'vitest';

import { useLibraryStore } from '@/stores/useLibraryStore';
import { getAllSongs } from '@/utils/songStorage';
import type { SongType } from '@/types/SongType';

vi.mock('@/utils/songStorage', () => ({
  getAllSongs: vi.fn(),
  saveSong: vi.fn(),
  deleteSong: vi.fn(),
}));

const song: SongType = {
  id: '1',
  title: 'Song',
  artists: 'Artist',
  key: 'C',
  mode: 'major',
  tempo: 120,
  duration: 200,
};

describe('getLibrary', () => {
  beforeEach(() => {
    vi.mocked(getAllSongs).mockReset().mockReturnValue([song]);
  });

  it('loads once when called again while still loading', async () => {
    const { getLibrary } = useLibraryStore.getState();

    await Promise.all([getLibrary(), getLibrary()]);

    expect(getAllSongs).toHaveBeenCalledTimes(1);
    expect(useLibraryStore.getState().status).toBe('ready');
  });

  it('does not reload once the library is ready', async () => {
    const { getLibrary } = useLibraryStore.getState();

    await getLibrary();
    await getLibrary();

    expect(getAllSongs).toHaveBeenCalledTimes(1);
    expect(useLibraryStore.getState().librarySongs).toEqual([song]);
  });

  it('can retry after an error', async () => {
    vi.mocked(getAllSongs).mockImplementationOnce(() => {
      throw new Error('boom');
    });
    vi.spyOn(console, 'error').mockImplementation(() => {});
    const { getLibrary } = useLibraryStore.getState();

    await getLibrary();
    expect(useLibraryStore.getState().status).toBe('error');

    await getLibrary();
    expect(getAllSongs).toHaveBeenCalledTimes(2);
    expect(useLibraryStore.getState().status).toBe('ready');
  });
});
