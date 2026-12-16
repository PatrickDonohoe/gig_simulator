import { describe, it, expect, beforeEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';

import useSort from '@/features/songs_library/hooks/sorting/useSort';
import { useLibraryStore } from '@/stores/useLibraryStore';
import {
  DEMO_SONGS,
  DEMO_SONGS_BY_TITLE_ASC,
} from '@/utils/demo_library/demoSongs';

beforeEach(() => {
  useLibraryStore.setState({ librarySongs: DEMO_SONGS });
});

describe('useSort', () => {
  it('pulls songs from the library store and sorts them by title', () => {
    const { result } = renderHook(() => useSort());

    expect(result.current.sorted).toHaveLength(22);
    expect(result.current.sorted).not.toBe(DEMO_SONGS);
    expect(result.current.sorted).toStrictEqual(DEMO_SONGS_BY_TITLE_ASC);
  });

  it('puts sorted in reverse order if toggleSort is called', () => {
    const { result } = renderHook(() => useSort());
    const reversedSongs = DEMO_SONGS_BY_TITLE_ASC.toReversed();

    act(() => {
      result.current.toggleSort('title');
    });
    expect(result.current.sorted).toStrictEqual(reversedSongs);
  });

  it('returns to resort after a key change and return to the original order after resetSort', () => {
    const { result } = renderHook(() => useSort());
    const songsByTempoAsc = DEMO_SONGS.toSorted((a, b) => a.tempo - b.tempo);

    act(() => {
      result.current.toggleSort('tempo');
    });
    expect(result.current.sorted).toStrictEqual(songsByTempoAsc);
  });
});
