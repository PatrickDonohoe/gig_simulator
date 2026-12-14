export const LIBRARY_VIEWS = ['tile', 'list'] as const;
export type LibraryView = (typeof LIBRARY_VIEWS)[number];
