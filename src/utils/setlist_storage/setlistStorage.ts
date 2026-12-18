import z from 'zod';

import {
  SubmitSetlistSchema,
  type SubmitSetlistType,
} from '@/features/create_setlist/types/SubmitSetlistType';

const SetlistRecordSchema = z.record(z.string(), SubmitSetlistSchema);

const STORAGE_KEY = 'setlists';

// Parses the JSON 'setlists' object in localStorage into a record containing all setlists.
export const parseSetlistsRecord = (): Record<string, SubmitSetlistType> => {
  const raw: string | null = localStorage.getItem(STORAGE_KEY);
  if (!raw) return {};
  let json: unknown;

  try {
    json = JSON.parse(raw);
  } catch (error) {
    console.error(error);
    return {};
  }

  const result = SetlistRecordSchema.safeParse(json);
  return result.success ? result.data : {};
};

export const saveSetList = (setlist: SubmitSetlistType): void => {
  // a function to retrieve the array of setlist records {setlistId: setlist}[] : {}
  const all = parseSetlistsRecord();
  // retrieves that array and saves the matching setlistId with the new values from the argument.
  all[setlist.setlistId] = setlist;
  // Sets local storage with the new value of all.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
};

// save several setlists with a single read/write of local storage
export const saveSetlists = (setlists: SubmitSetlistType[]): void => {
  const all = parseSetlistsRecord();
  setlists.forEach((setlist) => {
    all[setlist.setlistId] = setlist;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
};

export const getSetlist = (setlistId: string): SubmitSetlistType | undefined =>
  parseSetlistsRecord()[setlistId];

export const getAllSetLists = (): SubmitSetlistType[] =>
  Object.values(parseSetlistsRecord());

export const removeSetlistSong = (setId: string, songId: string) => {
  // retrieves the array of setlist records.
  const all = parseSetlistsRecord();
  // Separates the array of songs from the rest of the record value.
  const { setlistSongs, ...setlistRemainder } = all[setId];
  // Filters the passed song out of the songs array if it is a song and the id matches. All transitions are kept.
  const chosenSetlistRemainder = setlistSongs.filter(
    (s) => !(s.kind === 'song' && s.songId === songId),
  );
  // Mutates the setlist
  all[setId] = { setlistSongs: chosenSetlistRemainder, ...setlistRemainder };
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
};

export const getSetlistsContainingSong = (
  songId: string,
): SubmitSetlistType[] => {
  return getAllSetLists().filter((s) =>
    s.setlistSongs.some((r) => r.kind === 'song' && r.songId === songId),
  );
};

export const findSongAndRemove = (songId: string): string[] => {
  // Retrieves the record of all setlists.
  const all = parseSetlistsRecord();
  // Array of names for the setlists containing the supplied songId.
  const affected: string[] = [];
  // Loops through all setlists filtering out the passed song.
  for (const [id, setlist] of Object.entries(all)) {
    // Keeps all transitions and all songs whose id does not match the supplied songId.
    const kept = setlist.setlistSongs.filter(
      (r) => r.kind === 'song' && r.songId === songId,
    );
    // If the setlistSongs array length changed, update the record
    if (kept.length !== setlist.setlistSongs.length) {
      all[id] = { ...setlist, setlistSongs: kept };
      // Then, add that setlistName to the array of affected setlists.
      affected.push(setlist.setlistName);
    }
  }
  // Update localStorage.
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  // Return setlist names.
  return affected;
};
