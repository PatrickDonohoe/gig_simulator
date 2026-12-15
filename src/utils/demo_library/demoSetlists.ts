import type { SubmitSetlistType } from '@/features/create_setlist/types/SubmitSetlistType';
import type {
  SetlistRow,
  TransitionType,
} from '@/features/create_setlist/types/SetlistRow';

// Sample setlists built from DEMO_SONGS ids. Fixed ids keep loading idempotent.

const song = (songId: string): SetlistRow => ({ kind: 'song', songId });

const transition = (
  transitionId: string,
  seconds: number,
  notes?: string,
): TransitionType => ({
  kind: 'transition',
  transitionId,
  notes,
  transitionTime: {
    hours: 0,
    minutes: Math.floor(seconds / 60),
    seconds: seconds % 60,
  },
});

export const DEMO_SETLISTS: SubmitSetlistType[] = [
  {
    setlistId: 'demo-setlist-01',
    setlistName: 'Wedding Reception: First Set',
    setlistSongs: [
      song('demo-08'),
      transition('demo-t-01', 30, 'Welcome the couple, then straight in'),
      song('demo-14'),
      song('demo-12'),
      transition('demo-t-02', 45, 'Guitar swap; bass vamps in A'),
      song('demo-04'),
      song('demo-05'),
      song('demo-03'),
      transition('demo-t-03', 20, 'Get the crowd singing the chorus'),
      song('demo-02'),
    ],
  },
  {
    setlistId: 'demo-setlist-02',
    setlistName: 'Friday Bar Gig',
    setlistSongs: [
      song('demo-18'),
      song('demo-19'),
      transition('demo-t-04', 60, 'Retune to drop D'),
      song('demo-11'),
      song('demo-09'),
      song('demo-06'),
      transition('demo-t-05', 90, 'Shout out the bar staff, plug the merch'),
      song('demo-10'),
      song('demo-17'),
      song('demo-01'),
    ],
  },
];
