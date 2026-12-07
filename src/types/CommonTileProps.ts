import type { UseFieldArrayRemove } from 'react-hook-form';

import type { SongType } from '@/types/SongType';

export interface CommonTileProps {
  getSongData: (songId: string) => SongType | undefined;
  onClick: (e?: React.BaseSyntheticEvent) => Promise<void>;
  onRemove: UseFieldArrayRemove;
}
