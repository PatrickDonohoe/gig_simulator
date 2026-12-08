import type { RouteObject } from 'react-router';
import { Navigate, redirect } from 'react-router';

import { paths } from '@/routes/paths';
import CreateSetlistPage from '@/features/create_setlist/CreateSetlistPage';
import AnalyticsPage from '@/features/analytics/AnalyticsPage';
import ReviewSetlistsPage from '@/features/review_setlists/ReviewSetlistsPage';
import SongsLibraryPage from '@/features/songs_library/SongsLibraryPage';
import { SongFormRoutes } from '@/routes/SongFormRoutes';
import { getSetlist } from '@/utils/setlist_storage/setlistStorage';
import SetlistReviewForm from '@/features/review_setlists/view/SetlistReviewForm';
import ReviewSetlistsIndex from '@/features/review_setlists/view/ReviewSetlistsIndex';
import PerformancePage from '@/features/performance/PerformancePage';

const LIBRARY_VIEWS = ['tile', 'list'] as const;
export type LibraryView = (typeof LIBRARY_VIEWS)[number];

export const DashRoutes: RouteObject[] = [
  { index: true, element: <Navigate to="create" replace /> },
  {
    path: 'create',
    Component: CreateSetlistPage,
    children: SongFormRoutes,
  },
  { path: 'analytics', Component: AnalyticsPage },
  {
    path: 'review',
    Component: ReviewSetlistsPage,
    children: [
      { index: true, Component: ReviewSetlistsIndex },
      {
        id: 'setlist',
        path: ':setlistId',
        loader: ({ params }) => {
          const saved = getSetlist(params.setlistId!);
          if (!saved) throw new Response('Setlist not found', { status: 404 });
          return saved;
        },
        children: [
          {
            Component: SetlistReviewForm,
            children: [{ index: true, element: null }, ...SongFormRoutes],
          },
          { path: 'perform', Component: PerformancePage },
        ],
      },
    ],
  },
  {
    path: 'library',
    children: [
      { index: true, element: <Navigate to="tile" replace /> },
      {
        path: ':view',
        Component: SongsLibraryPage,
        loader: ({ params }) => {
          if (!LIBRARY_VIEWS.includes(params.view as LibraryView)) {
            throw redirect(`${paths.library}/tile`);
          }
          return null;
        },
        children: SongFormRoutes,
      },
    ],
  },
];
