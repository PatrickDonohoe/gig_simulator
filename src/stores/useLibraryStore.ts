import { create } from 'zustand';

import type { SongType } from '@/types/SongType';
import {
  getAllSongs,
  saveSong,
  deleteSong as deleteSongFromStorage,
} from '@/utils/songStorage';

type LoadStatus = 'idle' | 'ready' | 'loading' | 'error';

interface LibraryStore {
  librarySongs: SongType[];
  status: LoadStatus;
  getLibrary: () => Promise<void>;
  getSong: (id: string) => SongType | undefined;
  updateSong: (song: SongType) => void;
  addSong: (song: SongType) => void;
  deleteSong: (id: string) => void;
}

export const useLibraryStore = create<LibraryStore>((set, get) => ({
  librarySongs: [],
  status: 'idle',

  getLibrary: async () => {
    if (get().status === 'loading' || get().status === 'ready') return;
    set({ status: 'loading' });
    try {
      const songs = await Promise.resolve(getAllSongs());
      set({ librarySongs: songs, status: 'ready' });
    } catch (error) {
      set({ status: 'error' });
      console.error(error);
    }
  },

  getSong: (id) => get().librarySongs.find((song) => song.id === id),

  updateSong: (song) => {
    saveSong(song);
    set((state) => ({
      librarySongs: state.librarySongs.map((s) =>
        s.id === song.id ? song : s,
      ),
    }));
  },

  addSong: (song) => {
    saveSong(song);
    set((state) => ({
      librarySongs: state.librarySongs.some((s) => s.id === song.id)
        ? state.librarySongs
        : [...state.librarySongs, song],
    }));
  },

  deleteSong: (id) => {
    deleteSongFromStorage(id);
    set((state) => ({
      librarySongs: state.librarySongs.filter((song) => song.id !== id),
    }));
  },
}));
