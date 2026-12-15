import { describe, expect, it } from 'vitest';

import { SongTypeSchema } from '@/types/SongType';
import { SubmitSetlistSchema } from '@/features/create_setlist/types/SubmitSetlistType';
import { DEMO_SONGS } from '@/utils/demo_library/demoSongs';
import { DEMO_SETLISTS } from '@/utils/demo_library/demoSetlists';

describe('demo library data', () => {
  it('has valid songs with unique ids', () => {
    DEMO_SONGS.forEach((song) =>
      expect(SongTypeSchema.parse(song)).toBeTruthy(),
    );
    const ids = DEMO_SONGS.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('has valid setlists that only reference demo songs', () => {
    const songIds = new Set(DEMO_SONGS.map((s) => s.id));
    const transitionIds: string[] = [];

    DEMO_SETLISTS.forEach((setlist) => {
      expect(SubmitSetlistSchema.parse(setlist)).toBeTruthy();
      setlist.setlistSongs.forEach((row) => {
        if (row.kind === 'song') expect(songIds.has(row.songId)).toBe(true);
        else transitionIds.push(row.transitionId);
      });
    });

    expect(new Set(transitionIds).size).toBe(transitionIds.length);
  });
});
