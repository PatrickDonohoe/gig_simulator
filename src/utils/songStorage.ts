import z from 'zod';

import { SongTypeSchema, type SongType } from '@/types/SongType';

// key for all songs data to be retrieved from local storage
const STORAGE_KEY = 'songs';

// schema to evaluate the returned record from local storage
const SongsRecordSchema = z.record(z.string(), SongTypeSchema);

// return all songs
const parseSong = (): Record<string, SongType> => {
  const raw: string | null = localStorage.getItem(STORAGE_KEY);
  if (!raw) return {};
  let json: unknown;

  try {
    json = JSON.parse(raw);
  } catch (error) {
    console.error(error);
    return {};
  }
  const result = SongsRecordSchema.safeParse(json);
  return result.success ? result.data : {};
};

export const saveSong = (song: SongType): void => {
  const all = parseSong();
  all[song.id] = song;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
};

// save several songs with a single read/write of local storage
export const saveSongs = (songs: SongType[]): void => {
  const all = parseSong();
  songs.forEach((song) => {
    all[song.id] = song;
  });
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
};

export const getSong = (id: string): SongType | undefined => parseSong()[id];

export const getAllSongs = (): SongType[] => Object.values(parseSong());

export const deleteSong = (id: string): void => {
  const all = parseSong();
  delete all[id];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
};
