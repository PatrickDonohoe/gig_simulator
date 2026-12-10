import type { UseFieldArrayRemove, UseFieldArrayMove } from 'react-hook-form';

import type { SongType } from '@/types/SongType';

export interface CommonTileProps {
  getSongData: (songId: string) => SongType | undefined;
  onClick: (e?: React.BaseSyntheticEvent) => Promise<void>;
  onMove: UseFieldArrayMove;
  onRemove: UseFieldArrayRemove;
}
